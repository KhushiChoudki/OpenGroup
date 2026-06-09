// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title InsuranceClaims — Insurance claim creation & status tracking
/// @notice Society-Configurable layer. RWA files claims, Insurance Officer reviews.
contract InsuranceClaims is AccessControl {

    bytes32 public constant RWA_ROLE = keccak256("RWA_ROLE");
    bytes32 public constant INSURANCE_OFFICER_ROLE = keccak256("INSURANCE_OFFICER_ROLE");

    enum ClaimStatus { Pending, Approved, Rejected }

    struct Claim {
        uint256     id;
        string      incidentId;
        address     claimant;
        string      evidencePackCID;
        uint256     damageAmountWei;
        ClaimStatus status;
        string      rejectionReason;
        uint256     filedAt;
        uint256     decidedAt;
    }

    uint256 private _nextId = 1;
    mapping(uint256 => Claim)   private _claims;
    mapping(string  => uint256[]) private _byIncident;

    event ClaimFiled(uint256 indexed claimId, string incidentId,
        address claimant, uint256 damageAmountWei);
    event ClaimApproved(uint256 indexed claimId, address approvedBy);
    event ClaimRejected(uint256 indexed claimId, address rejectedBy,
        string reason);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RWA_ROLE, msg.sender);
        _grantRole(INSURANCE_OFFICER_ROLE, msg.sender);
    }

    function fileClaim(
        string calldata incidentId,
        address         claimantAddr,
        string calldata evidencePackCID,
        uint256         damageAmountWei
    ) external onlyRole(RWA_ROLE) returns (uint256) {
        require(bytes(incidentId).length > 0, "Empty ID");
        require(claimantAddr != address(0), "Zero addr");

        uint256 id = _nextId++;
        _claims[id] = Claim({
            id: id,
            incidentId: incidentId,
            claimant: claimantAddr,
            evidencePackCID: evidencePackCID,
            damageAmountWei: damageAmountWei,
            status: ClaimStatus.Pending,
            rejectionReason: "",
            filedAt: block.timestamp,
            decidedAt: 0
        });
        _byIncident[incidentId].push(id);

        emit ClaimFiled(id, incidentId, claimantAddr, damageAmountWei);
        return id;
    }

    function approveClaim(uint256 claimId)
        external onlyRole(INSURANCE_OFFICER_ROLE)
    {
        Claim storage c = _claims[claimId];
        require(c.filedAt != 0, "Not found");
        require(c.status == ClaimStatus.Pending, "Not pending");
        c.status    = ClaimStatus.Approved;
        c.decidedAt = block.timestamp;
        emit ClaimApproved(claimId, msg.sender);
    }

    function rejectClaim(uint256 claimId, string calldata reason)
        external onlyRole(INSURANCE_OFFICER_ROLE)
    {
        Claim storage c = _claims[claimId];
        require(c.filedAt != 0, "Not found");
        require(c.status == ClaimStatus.Pending, "Not pending");
        c.status          = ClaimStatus.Rejected;
        c.rejectionReason = reason;
        c.decidedAt       = block.timestamp;
        emit ClaimRejected(claimId, msg.sender, reason);
    }

    function getClaim(uint256 claimId)
        external view returns (Claim memory)
    {
        require(_claims[claimId].filedAt != 0, "Not found");
        return _claims[claimId];
    }

    function getClaimsByIncident(string calldata incidentId)
        external view returns (uint256[] memory)
    {
        return _byIncident[incidentId];
    }

    function getClaimCount() external view returns (uint256) {
        return _nextId - 1;
    }
}

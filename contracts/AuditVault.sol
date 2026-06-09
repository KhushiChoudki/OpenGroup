// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title AuditVault — Immutable evidence anchoring on-chain
/// @notice Platform-Standard layer. Anchors IPFS CIDs for photos, videos, docs.
contract AuditVault is AccessControl {

    bytes32 public constant STAMPER_ROLE = keccak256("STAMPER_ROLE");
    bytes32 public constant AUDITOR_ROLE = keccak256("AUDITOR_ROLE");

    enum EvidenceType { Photo, Video, Document, TestResult, WorkLog,
                        ServiceCertificate, InspectionReport }

    struct Evidence {
        string       incidentId;
        string       cid;
        EvidenceType evidenceType;
        address      uploader;
        uint256      anchoredAt;
    }

    // incidentId => Evidence[]
    mapping(string => Evidence[]) private _vault;
    uint256 private _totalAnchored;

    event EvidenceAnchored(string indexed incidentId, string cid,
        EvidenceType evidenceType, address uploader, uint256 timestamp);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(STAMPER_ROLE, msg.sender);
        _grantRole(AUDITOR_ROLE, msg.sender);
    }

    function anchorEvidence(
        string calldata incidentId,
        string calldata cid,
        EvidenceType    evidenceType,
        address         uploaderAddr
    ) external onlyRole(STAMPER_ROLE) {
        require(bytes(incidentId).length > 0, "Empty ID");
        require(bytes(cid).length > 0, "Empty CID");

        _vault[incidentId].push(Evidence({
            incidentId: incidentId,
            cid: cid,
            evidenceType: evidenceType,
            uploader: uploaderAddr,
            anchoredAt: block.timestamp
        }));
        _totalAnchored++;

        emit EvidenceAnchored(incidentId, cid, evidenceType,
            uploaderAddr, block.timestamp);
    }

    function getEvidenceCount(string calldata incidentId)
        external view returns (uint256)
    {
        return _vault[incidentId].length;
    }

    function getEvidence(string calldata incidentId, uint256 index)
        external view returns (Evidence memory)
    {
        require(index < _vault[incidentId].length, "Out of bounds");
        return _vault[incidentId][index];
    }

    function getAllEvidence(string calldata incidentId)
        external view returns (Evidence[] memory)
    {
        return _vault[incidentId];
    }

    function getTotalAnchored() external view returns (uint256) {
        return _totalAnchored;
    }
}

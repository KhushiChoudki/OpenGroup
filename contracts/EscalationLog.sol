// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title EscalationLog — PMC & Municipal escalation records
/// @notice Platform-Standard layer. Tracks escalation lifecycle.
contract EscalationLog is AccessControl {

    bytes32 public constant RWA_ROLE = keccak256("RWA_ROLE");
    bytes32 public constant PMC_ROLE = keccak256("PMC_ROLE");

    enum EscalationType { ToPMC, ToMunicipal }
    enum EscalationStatus { Raised, Acknowledged, EscalatedFurther, Resolved }

    struct Escalation {
        uint256          id;
        string           incidentId;
        EscalationType   escalationType;
        string           reason;
        string           evidenceCID;
        address          raisedBy;
        uint256          raisedAt;
        EscalationStatus status;
        string           municipalRef;
        string           outcome;
        uint256          resolvedAt;
    }

    uint256 private _nextId = 1;
    mapping(uint256 => Escalation) private _escalations;
    mapping(string  => uint256[]) private _byIncident;

    event EscalationRaised(uint256 indexed escalationId, string incidentId,
        EscalationType escalationType, address raisedBy);
    event EscalationAcknowledged(uint256 indexed escalationId, address acknowledgedBy);
    event EscalatedToMunicipal(uint256 indexed escalationId, string municipalRef);
    event EscalationResolved(uint256 indexed escalationId, string outcome);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RWA_ROLE, msg.sender);
        _grantRole(PMC_ROLE, msg.sender);
    }

    function raiseEscalation(
        string calldata incidentId,
        EscalationType  escalationType,
        string calldata reason,
        string calldata evidenceCID
    ) external onlyRole(RWA_ROLE) returns (uint256) {
        uint256 id = _nextId++;
        _escalations[id] = Escalation({
            id: id,
            incidentId: incidentId,
            escalationType: escalationType,
            reason: reason,
            evidenceCID: evidenceCID,
            raisedBy: msg.sender,
            raisedAt: block.timestamp,
            status: EscalationStatus.Raised,
            municipalRef: "",
            outcome: "",
            resolvedAt: 0
        });
        _byIncident[incidentId].push(id);

        emit EscalationRaised(id, incidentId, escalationType, msg.sender);
        return id;
    }

    function acknowledgeEscalation(uint256 escalationId)
        external onlyRole(PMC_ROLE)
    {
        Escalation storage e = _escalations[escalationId];
        require(e.raisedAt != 0, "Not found");
        require(e.status == EscalationStatus.Raised, "Not in Raised state");
        e.status = EscalationStatus.Acknowledged;
        emit EscalationAcknowledged(escalationId, msg.sender);
    }

    function pmcEscalateToMunicipal(
        uint256 escalationId,
        string calldata municipalRef
    ) external onlyRole(PMC_ROLE) {
        Escalation storage e = _escalations[escalationId];
        require(e.raisedAt != 0, "Not found");
        require(e.status == EscalationStatus.Acknowledged, "Must acknowledge first");
        e.status       = EscalationStatus.EscalatedFurther;
        e.municipalRef = municipalRef;
        emit EscalatedToMunicipal(escalationId, municipalRef);
    }

    function resolveEscalation(uint256 escalationId, string calldata outcome)
        external onlyRole(PMC_ROLE)
    {
        Escalation storage e = _escalations[escalationId];
        require(e.raisedAt != 0, "Not found");
        require(e.status != EscalationStatus.Resolved, "Already resolved");
        e.status     = EscalationStatus.Resolved;
        e.outcome    = outcome;
        e.resolvedAt = block.timestamp;
        emit EscalationResolved(escalationId, outcome);
    }

    function getEscalation(uint256 escalationId)
        external view returns (Escalation memory)
    {
        require(_escalations[escalationId].raisedAt != 0, "Not found");
        return _escalations[escalationId];
    }

    function getEscalationsByIncident(string calldata incidentId)
        external view returns (uint256[] memory)
    {
        return _byIncident[incidentId];
    }

    function getEscalationCount() external view returns (uint256) {
        return _nextId - 1;
    }
}

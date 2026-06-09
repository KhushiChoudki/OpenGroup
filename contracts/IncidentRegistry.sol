// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title IncidentRegistry — Core incident lifecycle (stamp → assign → resolve)
/// @notice Platform-Standard layer. No cross-contract calls.
contract IncidentRegistry is AccessControl {

    bytes32 public constant STAMPER_ROLE  = keccak256("STAMPER_ROLE");
    bytes32 public constant RESOLVER_ROLE = keccak256("RESOLVER_ROLE");
    bytes32 public constant AUDITOR_ROLE  = keccak256("AUDITOR_ROLE");
    bytes32 public constant INSURANCE_OFFICER_ROLE = keccak256("INSURANCE_OFFICER_ROLE");

    enum IncidentType   { Waterlogging, SewageLeak, LiftBreakdown, PowerOutage,
                          GarbageOverflow, FireSafety, WaterTank, CCTV,
                          StrayAnimal, ContractorSafety, WaterScarcity }
    enum IncidentStatus { Open, Assigned, Resolved }

    uint256 public constant SLA_WATERLOGGING = 4 hours;
    uint256 public constant SLA_SEWAGE       = 2 hours;

    struct Incident {
        string       incidentId;
        address      reporter;
        string       gpsCoords;
        string       photoHash;
        IncidentType incidentType;
        uint8        severity;
        bool         isHealthRisk;
        uint256      stampedAt;
        uint256      slaDeadline;
        address      vendorAddress;
        IncidentStatus status;
        string       resolutionHash;
        bool         slaBreached;
        bool         healthAdvisoryLifted;
        uint256      resolvedAt;
    }

    mapping(string => Incident) private _incidents;

    event IncidentStamped(string indexed incidentId, IncidentType incidentType,
        uint8 severity, string gpsCoords, string photoHash, uint256 timestamp);
    event VendorAssigned(string indexed incidentId, address vendor,
        uint256 slaDeadline, IncidentType incidentType);
    event IncidentResolved(string indexed incidentId, string resolutionHash,
        bool slaBreached, uint256 resolvedAt);
    event AuditExported(string indexed incidentId, address exportedBy,
        uint256 exportTimestamp);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(STAMPER_ROLE, msg.sender);
        _grantRole(RESOLVER_ROLE, msg.sender);
        _grantRole(AUDITOR_ROLE, msg.sender);
        _grantRole(INSURANCE_OFFICER_ROLE, msg.sender);
    }

    function stampIncident(
        string calldata incidentId,
        string calldata gpsCoords,
        string calldata photoHash,
        IncidentType    incidentType,
        uint8           severity,
        bool            isHealthRisk,
        address         reporter
    ) external onlyRole(STAMPER_ROLE) {
        require(bytes(incidentId).length > 0, "Empty ID");
        require(_incidents[incidentId].stampedAt == 0, "Duplicate");

        uint256 sla = incidentType == IncidentType.SewageLeak
            ? SLA_SEWAGE : SLA_WATERLOGGING;

        _incidents[incidentId] = Incident({
            incidentId: incidentId, reporter: reporter,
            gpsCoords: gpsCoords, photoHash: photoHash,
            incidentType: incidentType, severity: severity,
            isHealthRisk: isHealthRisk, stampedAt: block.timestamp,
            slaDeadline: 0, vendorAddress: address(0),
            status: IncidentStatus.Open, resolutionHash: "",
            slaBreached: false, healthAdvisoryLifted: false, resolvedAt: 0
        });
        // SLA deadline set on vendor assignment, stored as duration for now
        _incidents[incidentId].slaDeadline = sla;

        emit IncidentStamped(incidentId, incidentType, severity,
            gpsCoords, photoHash, block.timestamp);
    }

    function assignVendor(string calldata incidentId, address vendor)
        external onlyRole(STAMPER_ROLE)
    {
        Incident storage inc = _incidents[incidentId];
        require(inc.stampedAt != 0, "Not found");
        require(inc.status == IncidentStatus.Open, "Not open");

        uint256 deadline = block.timestamp + inc.slaDeadline;
        inc.vendorAddress = vendor;
        inc.slaDeadline   = deadline;
        inc.status        = IncidentStatus.Assigned;

        emit VendorAssigned(incidentId, vendor, deadline, inc.incidentType);
    }

    function markResolved(
        string calldata incidentId,
        string calldata resolutionHash,
        bool            healthAdvisoryLifted
    ) external onlyRole(RESOLVER_ROLE) {
        Incident storage inc = _incidents[incidentId];
        require(inc.stampedAt != 0, "Not found");
        require(inc.status == IncidentStatus.Assigned, "Not assigned");

        inc.resolutionHash       = resolutionHash;
        inc.healthAdvisoryLifted = healthAdvisoryLifted;
        inc.resolvedAt           = block.timestamp;
        inc.slaBreached          = block.timestamp > inc.slaDeadline;
        inc.status               = IncidentStatus.Resolved;

        emit IncidentResolved(incidentId, resolutionHash,
            inc.slaBreached, block.timestamp);
    }

    function emitAuditRecord(string calldata incidentId)
        external onlyRole(AUDITOR_ROLE)
    {
        require(_incidents[incidentId].stampedAt != 0, "Not found");
        emit AuditExported(incidentId, msg.sender, block.timestamp);
    }

    function getIncident(string calldata incidentId)
        external view returns (Incident memory)
    {
        require(_incidents[incidentId].stampedAt != 0, "Not found");
        return _incidents[incidentId];
    }

    function isSlaBreached(string calldata incidentId)
        external view returns (bool)
    {
        Incident storage inc = _incidents[incidentId];
        if (inc.status == IncidentStatus.Resolved) return inc.slaBreached;
        if (inc.status == IncidentStatus.Assigned)  return block.timestamp > inc.slaDeadline;
        return false;
    }
}

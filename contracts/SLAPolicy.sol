// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/// @title SLAPolicy — Configurable SLA durations per incident type
/// @notice Society-Configurable layer. PMC sets global defaults, RWA can tighten.
contract SLAPolicy is AccessControl {

    bytes32 public constant PMC_ROLE = keccak256("PMC_ROLE");
    bytes32 public constant RWA_ROLE = keccak256("RWA_ROLE");

    // Maps incidentType (uint8) => Policy
    struct Policy {
        uint256 responseSeconds;    // time vendor must acknowledge
        uint256 resolutionSeconds;  // time to fully resolve
        bool    isSet;
    }

    // Global defaults set by PMC
    mapping(uint8 => Policy) private _globalPolicy;
    // Society overrides: societyId => incidentType => Policy
    mapping(string => mapping(uint8 => Policy)) private _societyOverride;

    event PolicySet(uint8 indexed incidentType, uint256 responseSeconds,
        uint256 resolutionSeconds, address setBy);
    event SocietyOverrideSet(string societyId, uint8 indexed incidentType,
        uint256 responseSeconds, uint256 resolutionSeconds, address setBy);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(PMC_ROLE, msg.sender);
        _grantRole(RWA_ROLE, msg.sender);

        // Hard-coded defaults (per Samriddhi governance docs)
        _setDefault(0,  1 hours,   4 hours);   // Waterlogging
        _setDefault(1,  30 minutes, 2 hours);   // SewageLeak
        _setDefault(2,  15 minutes, 2 hours);   // LiftBreakdown
        _setDefault(3,  1 hours,   4 hours);    // PowerOutage
        _setDefault(4,  1 hours,   3 hours);    // GarbageOverflow
        _setDefault(5,  24 hours, 7 days);      // FireSafety compliance
        _setDefault(6,  1 hours,  48 hours);    // WaterTank contamination
        _setDefault(7,  30 minutes, 2 hours);   // CCTV outage
        _setDefault(8,  30 minutes, 1 hours);   // StrayAnimal
        _setDefault(9,  15 minutes, 1 hours);   // ContractorSafety
        _setDefault(10, 1 hours,  24 hours);    // WaterScarcity
    }

    function _setDefault(uint8 t, uint256 resp, uint256 resol) internal {
        _globalPolicy[t] = Policy(resp, resol, true);
    }

    /// @notice PMC sets or updates global SLA policy for an incident type
    function setPolicy(
        uint8   incidentType,
        uint256 responseSeconds,
        uint256 resolutionSeconds
    ) external onlyRole(PMC_ROLE) {
        require(resolutionSeconds > responseSeconds, "Resolution must > response");
        _globalPolicy[incidentType] = Policy(responseSeconds, resolutionSeconds, true);
        emit PolicySet(incidentType, responseSeconds, resolutionSeconds, msg.sender);
    }

    /// @notice RWA sets tighter SLA for their society (cannot be looser than global)
    function setSocietyOverride(
        string calldata societyId,
        uint8   incidentType,
        uint256 responseSeconds,
        uint256 resolutionSeconds
    ) external onlyRole(RWA_ROLE) {
        Policy storage global = _globalPolicy[incidentType];
        require(global.isSet, "No global policy");
        require(responseSeconds <= global.responseSeconds, "Cannot loosen response");
        require(resolutionSeconds <= global.resolutionSeconds, "Cannot loosen resolution");

        _societyOverride[societyId][incidentType] = Policy(
            responseSeconds, resolutionSeconds, true);
        emit SocietyOverrideSet(societyId, incidentType,
            responseSeconds, resolutionSeconds, msg.sender);
    }

    /// @notice Get effective policy (society override if set, else global)
    function getPolicy(string calldata societyId, uint8 incidentType)
        external view returns (uint256 responseSeconds, uint256 resolutionSeconds)
    {
        Policy storage ovr = _societyOverride[societyId][incidentType];
        if (ovr.isSet) return (ovr.responseSeconds, ovr.resolutionSeconds);

        Policy storage global = _globalPolicy[incidentType];
        require(global.isSet, "No policy");
        return (global.responseSeconds, global.resolutionSeconds);
    }

    /// @notice Get global policy only
    function getGlobalPolicy(uint8 incidentType)
        external view returns (uint256 responseSeconds, uint256 resolutionSeconds)
    {
        Policy storage p = _globalPolicy[incidentType];
        require(p.isSet, "No policy");
        return (p.responseSeconds, p.resolutionSeconds);
    }

    /// @notice Compute SLA deadline from a start timestamp
    function getSLADeadline(uint8 incidentType, uint256 startTimestamp)
        external view returns (uint256)
    {
        Policy storage p = _globalPolicy[incidentType];
        require(p.isSet, "No policy");
        return startTimestamp + p.resolutionSeconds;
    }
}

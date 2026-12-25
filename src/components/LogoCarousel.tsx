import React, { useState } from "react";
import { FaSearch, FaFilter, FaTimes, FaGlobeAfrica, FaUsers, FaSeedling, FaCheckCircle } from "react-icons/fa";
import "../styles/MembersTable.css";
import { members, type Member } from "../data/members";

// Function to group members by region and country
const groupByRegion = (members: Member[]) => {
  return members.reduce((regions, member) => {
    if (!regions[member.subregion]) {
      regions[member.subregion] = {};
    }
    if (!regions[member.subregion][member.country]) {
      regions[member.subregion][member.country] = [];
    }
    regions[member.subregion][member.country].push(member);
    return regions;
  }, {} as Record<string, Record<string, Member[]>>);
};

// Helper function to get country flag emoji
const getCountryFlag = (country: string) => {
  const flagEmojis: Record<string, string> = {
    'Benin': '🇧🇯', 'Togo': '🇹🇬', 'Mali': '🇲🇱', 'Ghana': '🇬🇭',
    'Chad': '🇹🇩', 'Mauritania': '🇲🇷', 'Ethiopia': '🇪🇹', 'Kenya': '🇰🇪',
    'Rwanda': '🇷🇼', 'Tanzania': '🇹🇿', 'Uganda': '🇺🇬', 'Namibia': '🇳🇦',
    'South Africa': '🇿🇦', 'Zambia': '🇿🇲'
  };
  return flagEmojis[country] || '🇦🇫';
};

const MembersTable: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Group members by region
  const regions = React.useMemo(() => groupByRegion(members), []);

  // Get unique regions and countries for filters
  const uniqueRegions = React.useMemo(() => {
    return Array.from(new Set(members.map(m => m.subregion))).sort();
  }, []);

  const uniqueCountries = React.useMemo(() => {
    if (selectedRegion === 'all') {
      return Array.from(new Set(members.map(m => m.country))).sort();
    }
    return Array.from(new Set(members.filter(m => m.subregion === selectedRegion).map(m => m.country))).sort();
  }, [selectedRegion]);

  // Filter members based on search and filters
  const filteredMembers = React.useMemo(() => {
    let filtered = members;

    if (searchTerm) {
      filtered = filtered.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedRegion !== 'all') {
      filtered = filtered.filter(member => member.subregion === selectedRegion);
    }

    if (selectedCountry !== 'all') {
      filtered = filtered.filter(member => member.country === selectedCountry);
    }

    if (activeTab !== 'all') {
      filtered = filtered.filter(member => member.subregion === activeTab);
    }

    return filtered;
  }, [searchTerm, selectedRegion, selectedCountry, activeTab]);

  // Group filtered members by region
  const filteredRegions = React.useMemo(() => {
    return groupByRegion(filteredMembers);
  }, [filteredMembers]);

  const formatNumber = (num: number): string => {
    if (num === 0) return '-';
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
    }
    return num.toString();
  };

  // Calculate total statistics
  const totalMembers = filteredMembers.reduce((sum, member) => sum + member.membersCount, 0);
  const totalAcreage = filteredMembers.reduce((sum, member) => sum + member.acreage, 0);
  const totalDelegates = filteredMembers.filter(member => member.hasDelegate).length;

  // Clear filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRegion('all');
    setSelectedCountry('all');
    setActiveTab('all');
  };

  // Check if any filters are active
  const hasActiveFilters = searchTerm || selectedRegion !== 'all' || selectedCountry !== 'all' || activeTab !== 'all';

  // Get statistics for each region
  const getRegionStats = (regionName: string) => {
    const regionMembers = members.filter(m => m.subregion === regionName);
    const totalMembers = regionMembers.reduce((sum, member) => sum + member.membersCount, 0);
    const totalAcreage = regionMembers.reduce((sum, member) => sum + member.acreage, 0);
    const totalDelegates = regionMembers.filter(member => member.hasDelegate).length;
    const countries = new Set(regionMembers.map(m => m.country)).size;
    
    return {
      organizations: regionMembers.length,
      members: totalMembers,
      acreage: totalAcreage,
      delegates: totalDelegates,
      countries
    };
  };

  return (
    <div className="text-content">
      <div className="header-section">
        <h2>INOFO Africa Member Organizations since 2017</h2>
        <div className="header-subtitle">
          <FaGlobeAfrica className="header-icon" />
          <span>Connecting organic farming communities across Africa</span>
        </div>
      </div>
      
      {/* Filter Controls */}
      <div className="filter-controls">
        <div className="filter-header">
          <div className="filter-title">
            <FaFilter />
            <span>Filter Organizations</span>
            {hasActiveFilters && (
              <button className="clear-filters" onClick={clearFilters}>
                <FaTimes /> Clear All
              </button>
            )}
          </div>
          <button 
            className="toggle-filters"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
        
        {showFilters && (
          <div className="filter-options">
            <div className="filter-group">
              <label htmlFor="search">Search</label>
              <div className="search-input-wrapper">
                <FaSearch className="search-icon" />
                <input
                  id="search"
                  type="text"
                  placeholder="Search organizations, countries, locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="region">Region</label>
              <select 
                id="region"
                value={selectedRegion} 
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setSelectedCountry('all'); // Reset country when region changes
                }}
                className="filter-select"
              >
                <option value="all">All Regions</option>
                {uniqueRegions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="country">Country</label>
              <select 
                id="country"
                value={selectedCountry} 
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="filter-select"
                disabled={selectedRegion === 'all'}
              >
                <option value="all">All Countries</option>
                {uniqueCountries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats Overview */}
      <div className="quick-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-number">+{filteredMembers.length}</div>
          <div className="stats-label">Organizations</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-number">+{formatNumber(totalMembers)}</div>
          <div className="stats-label">Total Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaSeedling />
          </div>
          <div className="stat-number">+{formatNumber(totalAcreage)}</div>
          <div className="stats-label">Total Acreage</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaCheckCircle />
          </div>
          <div className="stat-number">+{totalDelegates}</div>
          <div className="stats-label">2024 GA Delegates</div>
        </div>
      </div>

      <p className="members-summary">
        {hasActiveFilters && (
          <span className="filter-indicator">
            Showing filtered results: {filteredMembers.length} of {members.length} organizations
          </span>
        )}
        {!hasActiveFilters && (
          <span>Representing {Object.keys(regions).length} regions across Africa</span>
        )}
      </p>
      
      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Regions
        </button>
        {uniqueRegions.map(region => {
          const stats = getRegionStats(region);
          return (
            <button 
              key={region}
              className={`tab-button ${activeTab === region ? 'active' : ''}`}
              onClick={() => setActiveTab(region)}
            >
              {region}
              <span className="tab-badge">{stats.organizations}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'all' ? (
          // All regions view - show region cards
          <div className="regions-grid">
            {Object.keys(filteredRegions).map(region => {
              const stats = getRegionStats(region);
              return (
                <div key={region} className="region-card">
                  <div className="region-header">
                    <h3>{region}</h3>
                    <div className="region-stats">
                      <span className="stat-badge">
                        {stats.countries} countries
                      </span>
                      <span className="stat-badge">
                        {stats.organizations} organizations
                      </span>
                    </div>
                  </div>
                  <div className="region-details">
                    <div className="detail-row">
                      <span>Members:</span>
                      <span className="detail-value">{formatNumber(stats.members)}</span>
                    </div>
                    <div className="detail-row">
                      <span>Acreage:</span>
                      <span className="detail-value">{formatNumber(stats.acreage)}</span>
                    </div>
                    <div className="detail-row">
                      <span>Delegates:</span>
                      <span className="detail-value">{stats.delegates}</span>
                    </div>
                  </div>
                  <div className="region-countries">
                    {Object.keys(filteredRegions[region]).map(country => (
                      <div key={country} className="country-tag">
                        <span className="country-flag">{getCountryFlag(country)}</span>
                        <span>{country}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Single region view - show country cards with member details
          <div className="region-content">
            <h3 className="region-title">{activeTab}</h3>
            {Object.keys(filteredRegions).length === 0 ? (
              <div className="no-results">
                <p>No organizations found for the selected filters.</p>
              </div>
            ) : (
              Object.keys(filteredRegions).map(region => (
                <div key={region}>
                  {Object.keys(filteredRegions[region]).map(country => {
                    const countryMembers = filteredRegions[region][country];
                    return (
                      <div key={country} className="country-section">
                        <div className="country-header">
                          <h4>
                            <span className="country-flag">{getCountryFlag(country)}</span>
                            {country}
                          </h4>
                          <span className="country-org-count">{countryMembers.length} organizations</span>
                        </div>
                        <div className="members-grid">
                          {countryMembers.map((member) => (
                            <div key={member.id} className="member-card">
                              <div className="member-header">
                                <h5 className="member-name">{member.name}</h5>
                                {member.hasDelegate && (
                                  <span className="delegate-badge" title="Has delegate for 2024 GA">
                                    <FaCheckCircle />
                                  </span>
                                )}
                              </div>
                              {member.category && (
                                <p className="member-category">{member.category}</p>
                              )}
                              <p className="member-location">
                                📍 {member.location}
                              </p>
                              <div className="member-stats">
                                <div className="stat">
                                  <FaUsers />
                                  <span className="stat-value">{formatNumber(member.membersCount)}</span>
                                  <span className="stat-label">members</span>
                                </div>
                                <div className="stat">
                                  <FaSeedling />
                                  <span className="stat-value">{formatNumber(member.acreage)}</span>
                                  <span className="stat-label">acres</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MembersTable;
import React from 'react';

const SectionHeader = ({ index, label }) => (
    <div className="section-header">
        <span className="section-index">{index}</span>
        <span className="section-rule" />
        <span className="section-label-text">{label}</span>
    </div>
);

export default SectionHeader;

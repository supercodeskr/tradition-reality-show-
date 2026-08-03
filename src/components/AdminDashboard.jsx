import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('applicants');

  return (
    <div style={{display: 'flex', minHeight: '100vh', background: '#0a0c10', color: '#f3f4f6', fontFamily: 'Inter, sans-serif'}}>
      {/* Sidebar */}
      <div style={{width: '260px', background: '#111827', borderRight: '1px solid #1f2937', padding: '24px', display: 'flex', flexDirection: 'column'}}>
        <div style={{fontSize: '20px', fontWeight: 'bold', color: '#f59e0b', letterSpacing: '2px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px'}}>
          <svg width="24" height="24" viewBox="0 0 36 36"><rect x="1.5" y="1.5" width="33" height="33" rx="7" fill="none" stroke="#f59e0b" strokeWidth="2"/><line x1="11" y1="7" x2="11" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="18" y1="7" x2="18" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="25" y1="7" x2="25" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="7" y1="14" x2="29" y2="14" stroke="#b91c1c" strokeWidth="2.4"/><line x1="7" y1="22" x2="29" y2="22" stroke="#b91c1c" strokeWidth="2.4"/></svg>
          TRADITION
        </div>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1}}>
          <button onClick={() => setActiveTab('overview')} style={{padding: '12px 16px', background: activeTab === 'overview' ? '#1f2937' : 'transparent', color: activeTab === 'overview' ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: '0.2s'}}>Overview</button>
          <button onClick={() => setActiveTab('applicants')} style={{padding: '12px 16px', background: activeTab === 'applicants' ? '#1f2937' : 'transparent', color: activeTab === 'applicants' ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: '0.2s'}}>Applicants Database</button>
          <button onClick={() => setActiveTab('sponsors')} style={{padding: '12px 16px', background: activeTab === 'sponsors' ? '#1f2937' : 'transparent', color: activeTab === 'sponsors' ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: '0.2s'}}>Sponsors / Leads</button>
          <button onClick={() => setActiveTab('cms')} style={{padding: '12px 16px', background: activeTab === 'cms' ? '#1f2937' : 'transparent', color: activeTab === 'cms' ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: '0.2s'}}>Website CMS</button>
        </div>

        <div style={{paddingTop: '24px', borderTop: '1px solid #1f2937', color: '#6b7280', fontSize: '12px'}}>
          Logged in as: <strong>Admin</strong><br/>
          Serve International Pvt. Ltd.
        </div>
      </div>

      {/* Main Content */}
      <div style={{flexGrow: 1, padding: '40px', overflowY: 'auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <h1 style={{fontSize: '28px', fontWeight: '600', color: '#fff'}}>Applicants Database</h1>
          <a href="#" style={{textDecoration: 'none', color: '#f59e0b', fontSize: '14px', border: '1px solid #f59e0b', padding: '8px 16px', borderRadius: '6px'}}>Export CSV</a>
        </div>

        {/* Stats Row */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px'}}>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Total Applications</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#fff'}}>1,248</p>
          </div>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Reviewed (Phase 1)</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#10b981'}}>412</p>
          </div>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>New This Week</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#f59e0b'}}>+86</p>
          </div>
        </div>

        {/* Table */}
        <div style={{background: '#111827', borderRadius: '12px', border: '1px solid #1f2937', overflow: 'hidden'}}>
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
            <thead>
              <tr style={{background: '#1f2937', color: '#9ca3af', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px'}}>
                <th style={{padding: '16px 24px'}}>Applicant Name</th>
                <th style={{padding: '16px 24px'}}>Craft Category</th>
                <th style={{padding: '16px 24px'}}>Location</th>
                <th style={{padding: '16px 24px'}}>Date Applied</th>
                <th style={{padding: '16px 24px'}}>Status</th>
                <th style={{padding: '16px 24px'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Suman Bishwakarma', craft: 'Metalwork / Sculptures', loc: 'Lalitpur', date: 'Aug 03, 2026', status: 'Pending Review', color: '#f59e0b' },
                { name: 'Prajapati Ceramics', craft: 'Pottery & Ceramics', loc: 'Bhaktapur', date: 'Aug 02, 2026', status: 'Shortlisted', color: '#10b981' },
                { name: 'Nima Sherpa', craft: 'Textiles & Weaving', loc: 'Solukhumbu', date: 'Aug 01, 2026', status: 'Pending Review', color: '#f59e0b' },
                { name: 'Gopal Gandharva', craft: 'Music & Instruments', loc: 'Tanahun', date: 'Jul 30, 2026', status: 'Rejected', color: '#ef4444' },
                { name: 'Anita Chitrakar', craft: 'Paper & Painting', loc: 'Kathmandu', date: 'Jul 29, 2026', status: 'Shortlisted', color: '#10b981' },
              ].map((row, i) => (
                <tr key={i} style={{borderBottom: '1px solid #1f2937', fontSize: '14px'}}>
                  <td style={{padding: '16px 24px', fontWeight: '500'}}>{row.name}</td>
                  <td style={{padding: '16px 24px', color: '#9ca3af'}}>{row.craft}</td>
                  <td style={{padding: '16px 24px', color: '#9ca3af'}}>{row.loc}</td>
                  <td style={{padding: '16px 24px', color: '#9ca3af'}}>{row.date}</td>
                  <td style={{padding: '16px 24px'}}>
                    <span style={{background: `${row.color}20`, color: row.color, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'}}>{row.status}</span>
                  </td>
                  <td style={{padding: '16px 24px'}}><a href="#" style={{color: '#3b82f6', textDecoration: 'none'}}>View Profile</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React, { useState } from 'react';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('applicants');

  if (!isLoggedIn) {
    return (
      <div style={{display: 'flex', minHeight: '100vh', background: '#0a0c10', color: '#f3f4f6', fontFamily: 'Inter, sans-serif', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{background: '#111827', padding: '40px', borderRadius: '16px', border: '1px solid #1f2937', width: '100%', maxWidth: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
          <div style={{fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', letterSpacing: '2px', marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
            <svg width="24" height="24" viewBox="0 0 36 36"><rect x="1.5" y="1.5" width="33" height="33" rx="7" fill="none" stroke="#f59e0b" strokeWidth="2"/><line x1="11" y1="7" x2="11" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="18" y1="7" x2="18" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="25" y1="7" x2="25" y2="29" stroke="#f59e0b" strokeWidth="2"/><line x1="7" y1="14" x2="29" y2="14" stroke="#b91c1c" strokeWidth="2.4"/><line x1="7" y1="22" x2="29" y2="22" stroke="#b91c1c" strokeWidth="2.4"/></svg>
            TRADITION ADMIN
          </div>
          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', fontSize: '13px', color: '#9ca3af', marginBottom: '8px'}}>Username or Email</label>
            <input type="text" value="admin@serveintl.com" readOnly style={{width: '100%', padding: '12px 16px', background: '#1f2937', border: '1px solid #374151', borderRadius: '8px', color: '#fff', fontSize: '15px', outline: 'none', cursor: 'default'}} />
          </div>
          <div style={{marginBottom: '32px'}}>
            <label style={{display: 'block', fontSize: '13px', color: '#9ca3af', marginBottom: '8px'}}>Password</label>
            <input type="password" value="••••••••••••" readOnly style={{width: '100%', padding: '12px 16px', background: '#1f2937', border: '1px solid #374151', borderRadius: '8px', color: '#fff', fontSize: '15px', outline: 'none', letterSpacing: '2px', cursor: 'default'}} />
          </div>
          <button 
            onClick={() => setIsLoggedIn(true)} 
            style={{width: '100%', padding: '14px', background: '#f59e0b', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', transition: '0.2s', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center'}}
          >
            Login to Dashboard &rarr;
          </button>
          <p style={{textAlign: 'center', color: '#6b7280', fontSize: '12px', marginTop: '24px'}}>Demo Mode: Credentials are pre-filled.</p>
        </div>
      </div>
    );
  }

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
          <button onClick={() => setActiveTab('settings')} style={{padding: '12px 16px', background: activeTab === 'settings' ? '#1f2937' : 'transparent', color: activeTab === 'settings' ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: '0.2s'}}>Settings</button>
        </div>

        <div style={{paddingTop: '24px', borderTop: '1px solid #1f2937', color: '#6b7280', fontSize: '12px'}}>
          Logged in as: <strong>Admin</strong><br/>
          Serve International Pvt. Ltd.
          <button onClick={() => setIsLoggedIn(false)} style={{marginTop: '12px', background: 'transparent', border: '1px solid #374151', color: '#9ca3af', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', width: '100%', transition: '0.2s'}}>Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{flexGrow: 1, padding: '40px', overflowY: 'auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <h1 style={{fontSize: '28px', fontWeight: '600', color: '#fff'}}>Applicants Database</h1>
          <div style={{display: 'flex', gap: '12px'}}>
            <button style={{background: '#f59e0b', color: '#000', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: '0.2s'}}>+ Add New Applicant</button>
            <button style={{textDecoration: 'none', color: '#f59e0b', fontSize: '14px', border: '1px solid #f59e0b', padding: '8px 16px', borderRadius: '6px', background: 'transparent', cursor: 'pointer', transition: '0.2s'}}>Export CSV</button>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '40px'}}>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Total Applications</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#fff'}}>1,248</p>
          </div>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Reviewed</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#10b981'}}>412</p>
          </div>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>Pending</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#f59e0b'}}>836</p>
          </div>
          <div style={{background: '#111827', padding: '24px', borderRadius: '12px', border: '1px solid #1f2937'}}>
            <p style={{color: '#9ca3af', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>New This Week</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#3b82f6'}}>+86</p>
          </div>
        </div>

        {/* Table Options */}
        <div style={{background: '#111827', borderRadius: '12px', border: '1px solid #1f2937', overflow: 'hidden'}}>
          <div style={{padding: '16px 24px', borderBottom: '1px solid #1f2937', display: 'flex', gap: '12px'}}>
            <input type="text" placeholder="Search applicants..." style={{background: '#1f2937', border: '1px solid #374151', padding: '8px 16px', borderRadius: '6px', color: '#fff', fontSize: '14px', width: '300px', outline: 'none'}} />
            <select style={{background: '#1f2937', border: '1px solid #374151', padding: '8px 16px', borderRadius: '6px', color: '#fff', fontSize: '14px', outline: 'none'}}>
              <option>Filter by Category</option>
              <option>Textiles & Weaving</option>
              <option>Pottery & Ceramics</option>
              <option>Wood & Metal Craft</option>
              <option>Bamboo & Natural Fiber</option>
              <option>Jewelry & Ornaments</option>
              <option>Paper & Painting</option>
              <option>Food & Agriculture</option>
              <option>Beauty & Wellness</option>
              <option>Music & Instruments</option>
              <option>Other Traditional Crafts</option>
            </select>
          </div>
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
            <thead>
              <tr style={{background: '#1f2937', color: '#9ca3af', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px'}}>
                <th style={{padding: '16px 24px'}}>Applicant Info</th>
                <th style={{padding: '16px 24px'}}>Contact</th>
                <th style={{padding: '16px 24px'}}>Craft & Business</th>
                <th style={{padding: '16px 24px'}}>Pitch Video</th>
                <th style={{padding: '16px 24px'}}>Status</th>
                <th style={{padding: '16px 24px'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Suman Bishwakarma', loc: 'Lalitpur', phone: '+977 9841123456', craft: 'Metalwork & Sculptures', biz: 'Patan Metal Arts', video: 'youtube.com/watch?v=123', status: 'Pending Review', color: '#f59e0b' },
                { name: 'Prajapati Ceramics', loc: 'Bhaktapur', phone: '+977 9801122334', craft: 'Pottery & Ceramics', biz: 'Bhaktapur Clay Co.', video: 'drive.google.com/file/...', status: 'Shortlisted', color: '#10b981' },
                { name: 'Nima Sherpa', loc: 'Solukhumbu', phone: '+977 9851099887', craft: 'Textiles & Weaving', biz: 'Himalayan Looms', video: 'youtube.com/watch?v=456', status: 'Pending Review', color: '#f59e0b' },
                { name: 'Gopal Gandharva', loc: 'Tanahun', phone: '+977 9812345678', craft: 'Music & Instruments', biz: '-', video: 'youtube.com/watch?v=789', status: 'Rejected', color: '#ef4444' },
                { name: 'Anita Chitrakar', loc: 'Kathmandu', phone: '+977 9841000000', craft: 'Paper & Painting', biz: 'Nepali Thangka Arts', video: 'drive.google.com/file/...', status: 'Shortlisted', color: '#10b981' },
              ].map((row, i) => (
                <tr key={i} style={{borderBottom: '1px solid #1f2937', fontSize: '14px'}}>
                  <td style={{padding: '16px 24px'}}>
                    <div style={{fontWeight: '600', color: '#fff'}}>{row.name}</div>
                    <div style={{fontSize: '12px', color: '#9ca3af', marginTop: '4px'}}>{row.loc}</div>
                  </td>
                  <td style={{padding: '16px 24px', color: '#9ca3af'}}>{row.phone}</td>
                  <td style={{padding: '16px 24px'}}>
                    <div style={{color: '#e5e7eb'}}>{row.craft}</div>
                    <div style={{fontSize: '12px', color: '#9ca3af', marginTop: '4px'}}>{row.biz}</div>
                  </td>
                  <td style={{padding: '16px 24px'}}>
                    <a href={`https://${row.video}`} target="_blank" rel="noreferrer" style={{color: '#3b82f6', textDecoration: 'none'}}>View Video &rarr;</a>
                  </td>
                  <td style={{padding: '16px 24px'}}>
                    <span style={{background: `${row.color}20`, color: row.color, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'}}>{row.status}</span>
                  </td>
                  <td style={{padding: '16px 24px', display: 'flex', gap: '16px', alignItems: 'center', height: '100%'}}>
                    <button style={{background: 'transparent', border: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: '500', padding: 0}}>Review</button>
                  </td>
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

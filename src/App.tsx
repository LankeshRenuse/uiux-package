import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarBlank,
  CaretDown,
  Check,
  Clock,
  House,
  MagnifyingGlass,
  Plus,
  SlidersHorizontal,
  UsersThree,
  X,
} from '@phosphor-icons/react'
import '../design/tokens.css'
import '../design/kit/base.css'
import '../design/kit/layout.css'
import '../design/kit/components.css'
import './App.css'

const requests = [
  { initials: 'AM', name: 'Ava Mitchell', team: 'Design', type: 'Annual leave', dates: 'Dec 2 – Dec 6', days: '5 days', tone: 'rose' },
  { initials: 'JL', name: 'Jonah Lee', team: 'Engineering', type: 'Personal day', dates: 'Dec 4', days: '1 day', tone: 'gold' },
  { initials: 'PN', name: 'Priya Nair', team: 'Marketing', type: 'Annual leave', dates: 'Dec 9 – Dec 13', days: '5 days', tone: 'blue' },
]

const teamAway = [
  { initials: 'CW', name: 'Casey Wong', detail: 'Today · Annual leave', tone: 'gold' },
  { initials: 'MB', name: 'Morgan Brooks', detail: 'Today · Sick leave', tone: 'blue' },
  { initials: 'ET', name: 'Eli Turner', detail: 'Tomorrow · Personal day', tone: 'rose' },
]

function App() {
  const [leaveRequests, setLeaveRequests] = useState(requests)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [periodOpen, setPeriodOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [optionsFor, setOptionsFor] = useState<string | null>(null)
  const [dialog, setDialog] = useState<'request' | 'calendar' | 'profile' | null>(null)
  const [notice, setNotice] = useState('')
  const [requestName, setRequestName] = useState('')
  const [requestType, setRequestType] = useState('Annual leave')
  const [requestDates, setRequestDates] = useState('')
  const [period, setPeriod] = useState('This month')
  const filteredRequests = leaveRequests.filter((request) =>
    `${request.name} ${request.team} ${request.type}`.toLowerCase().includes(query.toLowerCase()),
  )
  const resolveRequest = (name: string, action: 'approved' | 'declined') => {
    setLeaveRequests((current) => current.filter((request) => request.name !== name))
    setOptionsFor(null)
    setNotice(`${name}'s request ${action}.`)
    window.setTimeout(() => setNotice(''), 2600)
  }

  return (
    <div className="dashboard-shell dk-container">
      <aside className="dk-sidebar sidebar" aria-label="Main navigation">
        <a className="brand" href="#overview" aria-label="Bloom home">
          <span className="brand-mark">b.</span>
          <span>daylight</span>
        </a>
        <div className="workspace-switcher">
          <span className="workspace-avatar">N</span>
          <span className="workspace-copy"><strong>Northstar Studio</strong><small>Workspace</small></span>
          <CaretDown size={15} weight="bold" aria-hidden="true" />
        </div>
        <span className="nav-caption">WORKSPACE</span>
        <nav className="side-nav">
          <a className="nav-item is-active" href="#overview"><House size={18} weight="fill" />Overview</a>
          <a className="nav-item" href="#requests"><CalendarBlank size={18} />Time off</a>
          <a className="nav-item" href="#team"><UsersThree size={18} />People<span className="nav-count">12</span></a>
        </nav>
        <div className="sidebar-bottom">
          <div className="balance-note">
            <span className="balance-icon"><CalendarBlank size={17} /></span>
            <div><strong>Plan your next break</strong><span>14 days left this year</span></div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
          <button className="profile-button" type="button" aria-expanded={profileOpen} onClick={() => setProfileOpen((open) => !open)}>
            <span className="avatar avatar-profile">SK</span>
            <span className="profile-copy"><strong>Sam Kim</strong><small>People lead</small></span>
            <CaretDown size={15} aria-hidden="true" />
          </button>
          {profileOpen && <div className="profile-popover"><strong>Sam Kim</strong><span>People lead · Northstar Studio</span><button type="button" onClick={() => { setProfileOpen(false); setNotice('Profile settings are up to date.') }}>Profile settings</button></div>}
        </div>
      </aside>

      <main className="main-area">
        <header className="dk-topbar topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-actions">
            <span className="today-label">Monday, December 1, 2025</span>
            <div className="toolbar-control">
              <button className="dk-btn dk-btn--secondary search-button" type="button" aria-label="Search team and requests" aria-expanded={searchOpen} onClick={() => { setSearchOpen((open) => !open); setPeriodOpen(false); setProfileOpen(false) }}><MagnifyingGlass size={17} /><span>Search</span><kbd>⌘ K</kbd></button>
              {searchOpen && <div className="toolbar-popover search-popover"><label htmlFor="dashboard-search">Search people or requests</label><input id="dashboard-search" className="dk-input" type="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, team, or leave type" /></div>}
            </div>
            <button className="dk-btn new-request" type="button" onClick={() => setDialog('request')}><Plus size={17} weight="bold" />New request</button>
            <button className="avatar avatar-top" type="button" aria-label="Open Sam Kim profile" onClick={() => setDialog('profile')}>SK</button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row" id="overview">
            <div><p className="eyebrow">MONDAY, DECEMBER 1</p><h1>Your team, in rhythm.</h1><p className="welcome-copy">A little breathing room makes for better work. Here’s how your team is doing.</p></div>
            <div className="toolbar-control period-control">
              <button className="dk-btn dk-btn--secondary period-button" type="button" aria-expanded={periodOpen} onClick={() => { setPeriodOpen((open) => !open); setSearchOpen(false) }}><CalendarBlank size={17} />{period}<CaretDown size={14} /></button>
              {periodOpen && <div className="toolbar-popover period-popover" role="menu" aria-label="Choose dashboard period">{['This week', 'This month', 'This quarter'].map((option) => <button type="button" role="menuitemradio" aria-checked={period === option} key={option} onClick={() => { setPeriod(option); setPeriodOpen(false) }}>{option}</button>)}</div>}
            </div>
          </section>

          <section className="overview-grid" aria-label="Leave overview">
            <article className="dk-card feature-stat">
              <div className="feature-topline"><span className="stat-kicker">TIME TO RECHARGE</span><span className="feature-period">DEC 2025</span></div>
              <div className="feature-number" aria-label="18 people away this month">18<span> people</span></div>
              <div className="feature-foot"><span className="feature-label">taking time away this month</span><span className="trend"><ArrowUpRight size={15} /> 12% <span>vs. last month</span></span></div>
              <div className="month-rhythm" aria-label="Team leave days across December">
                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map((day, index) => <span key={day} className={index === 2 || index === 3 || index === 8 || index === 9 || index === 10 || index === 19 || index === 20 || index === 27 ? 'rhythm-day is-away' : 'rhythm-day'} />)}
                <span className="rhythm-caption">A softer December, by design.</span>
              </div>
            </article>
            <article className="dk-stat stat-tile pending-stat">
              <div className="tile-heading"><span className="tile-icon pending-icon"><Clock size={17} /></span><span className="dk-badge">Needs a look</span></div>
              <div className="tile-value">{String(leaveRequests.length).padStart(2, '0')}</div><span className="dk-stat__label">Requests to review</span>
              <a className="tile-link" href="#requests">Review requests <ArrowUpRight size={15} /></a>
            </article>
            <article className="dk-stat stat-tile coverage-stat">
              <div className="tile-heading"><span className="tile-icon coverage-icon"><UsersThree size={17} /></span><span className="coverage-meta">Right on track</span></div>
              <div className="tile-value">94<span className="value-unit">%</span></div><span className="dk-stat__label">Team coverage this week</span>
              <div className="coverage-track"><span /></div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="dk-card requests-card" id="requests">
              <div className="section-heading"><div><div className="section-title-row"><h2>Needs your attention</h2><span className="count-pill">{leaveRequests.length}</span></div><p>{query ? `Matching “${query}”.` : 'Leave requests, ready when you are.'}</p></div><a className="text-link" href="#requests">View all <ArrowUpRight size={15} /></a></div>
              <div className="request-list">
                {filteredRequests.map((request) => <div className="request-row" key={request.name}>
                  <span className={`avatar avatar-${request.tone}`}>{request.initials}</span>
                  <div className="request-person"><strong>{request.name}</strong><span>{request.team} <i>·</i> {request.type}</span></div>
                  <div className="request-dates"><strong>{request.dates}</strong><span>{request.days}</span></div>
                  <div className="request-actions"><button className="approve-button" type="button" aria-label={`Approve ${request.name}'s request`} onClick={() => resolveRequest(request.name, 'approved')}><Check size={17} weight="bold" /></button><button className="more-button" type="button" aria-label={`More options for ${request.name}'s request`} aria-expanded={optionsFor === request.name} onClick={() => setOptionsFor((current) => current === request.name ? null : request.name)}><SlidersHorizontal size={16} /></button>
                    {optionsFor === request.name && <div className="request-popover" role="menu"><strong>{request.name}</strong><span>{request.type} · {request.dates}</span><button type="button" role="menuitem" onClick={() => resolveRequest(request.name, 'declined')}>Decline request</button></div>}
                  </div>
                </div>)}
                {filteredRequests.length === 0 && <div className="empty-requests">{leaveRequests.length ? 'No requests match that search.' : 'All caught up. No requests to review.'}</div>}
              </div>
              <a className="mobile-view-all" href="#requests">See all requests <ArrowUpRight size={15} /></a>
            </article>

            <article className="dk-card away-card" id="team">
              <div className="section-heading"><div><h2>Out of office</h2><p>Today & tomorrow</p></div><button className="text-link" type="button" onClick={() => setDialog('calendar')}>Team calendar <ArrowUpRight size={15} /></button></div>
              <div className="away-date"><span className="date-dot" />MON, DEC 1 <span className="away-count">2 people</span></div>
              {teamAway.slice(0, 2).map((person) => <div className="away-row" key={person.name}><span className={`avatar avatar-${person.tone}`}>{person.initials}</span><div><strong>{person.name}</strong><span>{person.detail}</span></div></div>)}
              <div className="away-date tomorrow-date"><span className="date-dot date-dot-muted" />TUE, DEC 2 <span className="away-count">1 person</span></div>
              <div className="away-row"><span className={`avatar avatar-${teamAway[2].tone}`}>{teamAway[2].initials}</span><div><strong>{teamAway[2].name}</strong><span>{teamAway[2].detail}</span></div></div>
              <button className="calendar-link" type="button" onClick={() => setDialog('calendar')}><CalendarBlank size={16} />Open team calendar <ArrowDownRight size={15} /></button>
            </article>
          </section>

          <footer className="page-footer"><span>Good work needs room to breathe.</span><span>Leave year resets in 30 days</span></footer>
        </div>
      </main>
      {dialog && <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(null) }}>
        <section className="dashboard-dialog" role="dialog" aria-modal="true" aria-labelledby="dashboard-dialog-title">
          <div className="dialog-heading"><div><p className="eyebrow">DAYLIGHT · NORTHSTAR STUDIO</p><h2 id="dashboard-dialog-title">{dialog === 'request' ? 'Plan some time away' : dialog === 'calendar' ? 'Team calendar' : 'Your profile'}</h2></div><button className="dialog-close" type="button" aria-label="Close dialog" onClick={() => setDialog(null)}><X size={18} /></button></div>
          {dialog === 'request' ? <form className="request-form" onSubmit={(event) => { event.preventDefault(); const name = requestName.trim() || 'Sam Kim'; const initials = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(); setLeaveRequests((current) => [...current, { initials, name, team: 'People', type: requestType, dates: requestDates || 'Date to confirm', days: '1 day', tone: 'rose' }]); setRequestName(''); setRequestDates(''); setDialog(null); setNotice('Your leave request has been added.') }}>
            <label className="dk-field"><span className="dk-field__label">Your name</span><input className="dk-input" value={requestName} onChange={(event) => setRequestName(event.target.value)} placeholder="Sam Kim" /></label>
            <label className="dk-field"><span className="dk-field__label">Time off type</span><select className="dk-select" value={requestType} onChange={(event) => setRequestType(event.target.value)}><option>Annual leave</option><option>Personal day</option><option>Sick leave</option></select></label>
            <label className="dk-field"><span className="dk-field__label">Dates</span><input className="dk-input" value={requestDates} onChange={(event) => setRequestDates(event.target.value)} placeholder="e.g. Dec 15 – Dec 19" /></label>
            <div className="dialog-actions"><button className="dk-btn dk-btn--secondary" type="button" onClick={() => setDialog(null)}>Cancel</button><button className="dk-btn" type="submit">Send request <ArrowUpRight size={16} /></button></div>
          </form> : dialog === 'calendar' ? <div className="calendar-dialog-list">{teamAway.map((person) => <div className="away-row" key={person.name}><span className={`avatar avatar-${person.tone}`}>{person.initials}</span><div><strong>{person.name}</strong><span>{person.detail}</span></div></div>)}<p>Team coverage is at 94% this week.</p><div className="dialog-actions"><button className="dk-btn" type="button" onClick={() => setDialog(null)}>Done</button></div></div> : <div className="profile-dialog"><span className="avatar avatar-profile">SK</span><strong>Sam Kim</strong><span>People lead · Northstar Studio</span><div className="dialog-actions"><button className="dk-btn" type="button" onClick={() => setDialog(null)}>Done</button></div></div>}
        </section>
      </div>}
      {notice && <div className="dashboard-toast" role="status">{notice}</div>}
    </div>
  )
}

export default App

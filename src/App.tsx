import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'

type Priority = 'High' | 'Medium' | 'Low'
type TaskStatus = 'todo' | 'done'
type Task = {
  id: string
  title: string
  project: string
  priority: Priority
  dueDate: string
  status: TaskStatus
}
type View = 'inbox' | 'today' | 'upcoming' | 'all' | 'project'
type IconName =
  | 'inbox'
  | 'sun'
  | 'calendar'
  | 'grid'
  | 'search'
  | 'plus'
  | 'chevron'
  | 'check'
  | 'clock'
  | 'spark'
  | 'more'
  | 'arrow'
  | 'close'
  | 'target'
  | 'leaf'
  | 'briefcase'
  | 'layers'
  | 'settings'
  | 'bell'
  | 'play'
  | 'pause'

const projects = [
  { id: 'studio', name: 'Studio refresh', color: '#9384f7', icon: 'layers' as const },
  { id: 'mobile', name: 'Mobile app', color: '#f0a36b', icon: 'briefcase' as const },
  { id: 'personal', name: 'Personal', color: '#6cc9a5', icon: 'leaf' as const },
]

const dateAtOffset = (offset: number) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const initialTasks: Task[] = [
  { id: 'task-1', title: 'Review the new dashboard concepts', project: 'studio', priority: 'High', dueDate: dateAtOffset(0), status: 'todo' },
  { id: 'task-2', title: 'Send feedback to the design team', project: 'studio', priority: 'Medium', dueDate: dateAtOffset(0), status: 'todo' },
  { id: 'task-3', title: 'Prepare notes for sprint planning', project: 'mobile', priority: 'Low', dueDate: dateAtOffset(0), status: 'todo' },
  { id: 'task-4', title: 'Update the component inventory', project: 'studio', priority: 'Medium', dueDate: dateAtOffset(1), status: 'todo' },
  { id: 'task-5', title: 'Sketch the onboarding flow', project: 'mobile', priority: 'High', dueDate: dateAtOffset(2), status: 'todo' },
  { id: 'task-6', title: 'Take a proper lunch break', project: 'personal', priority: 'Low', dueDate: dateAtOffset(0), status: 'done' },
]

const iconPaths: Record<IconName, ReactNode> = {
  inbox: <><path d="M4 4h16v13h-5l-2 3h-2l-2-3H4z" /><path d="M4 13h5l2 3h2l2-3h5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
  plus: <path d="M12 5v14m-7-7h14" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16Z" /><path d="M5 20c2-5 5-8 10-11" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  play: <path d="m8 5 12 7-12 7z" />,
  pause: <><path d="M8 5h3v14H8zM15 5h3v14h-3z" /></>,
}

function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  )
}

function readTasks(): Task[] {
  const saved = localStorage.getItem('orbit-tasks')
  if (!saved) return initialTasks
  try {
    const parsed: unknown = JSON.parse(saved)
    if (Array.isArray(parsed) && parsed.every((task) =>
      task && typeof task.id === 'string' && typeof task.title === 'string' &&
      typeof task.project === 'string' && typeof task.dueDate === 'string' &&
      ['High', 'Medium', 'Low'].includes(task.priority) &&
      ['todo', 'done'].includes(task.status))) {
      return parsed as Task[]
    }
    console.warn('Saved tasks were invalid; showing the example tasks instead.')
  } catch (error) {
    console.warn('Saved tasks could not be read; showing the example tasks instead.', error)
  }
  return initialTasks
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(readTasks)
  const [activeView, setActiveView] = useState<View>('today')
  const [activeProject, setActiveProject] = useState('studio')
  const [taskTab, setTaskTab] = useState<'all' | 'active' | 'completed'>('all')
  const [search, setSearch] = useState('')
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [focusRunning, setFocusRunning] = useState(false)
  const [focusSeconds, setFocusSeconds] = useState(25 * 60)
  const [newTitle, setNewTitle] = useState('')
  const [newProject, setNewProject] = useState('studio')
  const [newPriority, setNewPriority] = useState<Priority>('Medium')
  const [newDueDate, setNewDueDate] = useState(dateAtOffset(0))

  const today = dateAtOffset(0)
  const todayTasks = tasks.filter((task) => task.dueDate === today)
  const doneToday = todayTasks.filter((task) => task.status === 'done').length
  const openToday = todayTasks.length - doneToday

  useEffect(() => {
    localStorage.setItem('orbit-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    if (!focusRunning) return
    const timer = window.setInterval(() => {
      setFocusSeconds((seconds) => {
        if (seconds <= 1) {
          setFocusRunning(false)
          return 25 * 60
        }
        return seconds - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [focusRunning])

  useEffect(() => {
    if (!showTaskForm) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowTaskForm(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showTaskForm])

  const visibleTasks = useMemo(() => {
    let result = tasks
    if (activeView === 'inbox') result = result.filter((task) => task.status === 'todo')
    if (activeView === 'today') result = result.filter((task) => task.dueDate === today)
    if (activeView === 'upcoming') result = result.filter((task) => task.dueDate > today)
    if (activeView === 'project') result = result.filter((task) => task.project === activeProject)
    if (taskTab === 'active') result = result.filter((task) => task.status === 'todo')
    if (taskTab === 'completed') result = result.filter((task) => task.status === 'done')
    const query = search.trim().toLowerCase()
    if (query) result = result.filter((task) => task.title.toLowerCase().includes(query))
    return result
  }, [activeProject, activeView, search, taskTab, tasks, today])

  const viewTitle = activeView === 'project'
    ? projects.find((project) => project.id === activeProject)?.name ?? 'Project'
    : ({ inbox: 'Inbox', today: 'Today', upcoming: 'Upcoming', all: 'All tasks' } as const)[activeView]

  const openForm = () => {
    setNewTitle('')
    setNewProject(activeView === 'project' ? activeProject : 'studio')
    setNewPriority('Medium')
    setNewDueDate(dateAtOffset(0))
    setShowTaskForm(true)
  }

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setTasks((current) => [{
      id: crypto.randomUUID(),
      title,
      project: newProject,
      priority: newPriority,
      dueDate: newDueDate,
      status: 'todo',
    }, ...current])
    setShowTaskForm(false)
  }

  const toggleTask = (id: string) => {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, status: task.status === 'done' ? 'todo' : 'done' } : task))
  }

  const navigate = (view: View, project = activeProject) => {
    setActiveView(view)
    setActiveProject(project)
    setTaskTab('all')
  }

  const formattedDate = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
  const formattedTime = `${String(Math.floor(focusSeconds / 60)).padStart(2, '0')}:${String(focusSeconds % 60).padStart(2, '0')}`

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Orbit home" onClick={() => navigate('today')}>
          <span className="brand-mark"><Icon name="target" size={21} /></span>
          <span>orbit<span className="brand-period">.</span></span>
        </a>

        <button className="workspace-switcher" type="button" onClick={() => navigate('all')}>
          <span className="workspace-avatar">S</span>
          <span className="workspace-copy"><strong>Studio workspace</strong><small>Free plan</small></span>
          <Icon name="chevron" size={15} className="switch-chevron" />
        </button>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <NavItem icon="inbox" label="Inbox" count={tasks.filter((task) => task.status === 'todo').length} active={activeView === 'inbox'} onClick={() => navigate('inbox')} />
          <NavItem icon="sun" label="Today" count={openToday} active={activeView === 'today'} onClick={() => navigate('today')} />
          <NavItem icon="calendar" label="Upcoming" active={activeView === 'upcoming'} onClick={() => navigate('upcoming')} />
          <NavItem icon="grid" label="All tasks" active={activeView === 'all'} onClick={() => navigate('all')} />
        </nav>

        <div className="project-heading">
          <div className="sidebar-label">YOUR PROJECTS</div>
          <button type="button" className="icon-button subtle-button" aria-label="Create a task" onClick={openForm}><Icon name="plus" size={16} /></button>
        </div>
        <nav className="project-nav" aria-label="Projects">
          {projects.map((project) => (
            <button type="button" key={project.id} aria-label={project.name} className={`project-link ${activeView === 'project' && activeProject === project.id ? 'selected' : ''}`} onClick={() => navigate('project', project.id)}>
              <span className="project-dot" style={{ backgroundColor: project.color }} />
              <span>{project.name}</span>
              <span className="project-count">{tasks.filter((task) => task.project === project.id && task.status === 'todo').length}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon"><Icon name="spark" size={17} /></span>
            <strong>A little progress<br />adds up.</strong>
            <span>Keep showing up for your goals.</span>
            <div className="tip-progress"><i /></div>
            <small>3 day streak <span>✦</span></small>
          </div>
          <button className="profile-button" type="button" onClick={() => navigate('all')}>
            <span className="profile-avatar">JD</span>
            <span className="profile-copy"><strong>Jamie Davis</strong><small>Personal space</small></span>
            <Icon name="more" size={19} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{viewTitle}</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Icon name="search" size={16} />
              <input aria-label="Search tasks" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" type="button" aria-label="Notifications"><Icon name="bell" size={18} /><i /></button>
            <span className="top-avatar">JD</span>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">{formattedDate}</p>
              <h1>Make room for <em>deep work.</em></h1>
              <p className="welcome-subtitle">A clear mind starts with a clear plan. You’ve got this.</p>
            </div>
            <button className="button button-primary" type="button" onClick={openForm}><Icon name="plus" size={17} /> New task</button>
          </section>

          <section className="summary-grid" aria-label="Daily summary">
            <div className="summary-card progress-card">
              <div className="summary-card-heading"><span className="summary-icon lavender"><Icon name="check" size={17} /></span><span>Daily progress</span><button className="icon-button" aria-label="Daily progress details" type="button"><Icon name="more" size={18} /></button></div>
              <div className="progress-numbers"><strong>{doneToday}<small>/{todayTasks.length}</small></strong><span>tasks completed</span></div>
              <div className="progress-track"><span style={{ width: `${todayTasks.length ? Math.round((doneToday / todayTasks.length) * 100) : 0}%` }} /></div>
              <div className="summary-foot"><span>{openToday ? `${openToday} tasks left for today` : 'You’re all caught up'}</span><b>{todayTasks.length ? Math.round((doneToday / todayTasks.length) * 100) : 0}%</b></div>
            </div>

            <div className="summary-card focus-summary">
              <div className="summary-card-heading"><span className="summary-icon peach"><Icon name="clock" size={17} /></span><span>Focus time</span><span className="live-dot" /></div>
              <div className="focus-readout"><strong>2<small>h</small> 24<small>m</small></strong><span>this week</span></div>
              <div className="week-bars" aria-label="Focus time this week">
                {[42, 70, 52, 86, 62, 33, 18].map((height, index) => <span className={index === 3 ? 'today-bar' : ''} key={index}><i style={{ height: `${height}%` }} /></span>)}
              </div>
              <div className="week-labels"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
            </div>

            <div className="summary-card streak-card">
              <div className="summary-card-heading"><span className="summary-icon mint"><Icon name="spark" size={17} /></span><span>Current streak</span></div>
              <div className="streak-readout"><strong>3</strong><span>days</span><span className="streak-flame">✦</span></div>
              <p>You’re building a good rhythm.<br />Keep the momentum going.</p>
              <div className="streak-days"><i className="complete">M</i><i className="complete">T</i><i className="complete">W</i><i>T</i><i>F</i><i>S</i><i>S</i></div>
            </div>
          </section>

          <section className="content-grid">
            <div className="tasks-panel">
              <div className="section-heading">
                <div><p className="eyebrow">YOUR PLAN</p><h2>{viewTitle}<span className="heading-count">{visibleTasks.length}</span></h2></div>
                <div className="task-controls"><button type="button" className="filter-button" onClick={() => setTaskTab(taskTab === 'all' ? 'active' : 'all')}><span className="filter-dot" />{taskTab === 'active' ? 'Active' : 'Filter'}<Icon name="chevron" size={14} /></button><button type="button" className="icon-button" aria-label="More task options"><Icon name="more" size={19} /></button></div>
              </div>

              <div className="task-tabs" role="tablist" aria-label="Task status">
                <button type="button" role="tab" aria-selected={taskTab === 'all'} className={taskTab === 'all' ? 'active' : ''} onClick={() => setTaskTab('all')}>All tasks <span>{visibleTasks.length}</span></button>
                <button type="button" role="tab" aria-selected={taskTab === 'active'} className={taskTab === 'active' ? 'active' : ''} onClick={() => setTaskTab('active')}>In progress</button>
                <button type="button" role="tab" aria-selected={taskTab === 'completed'} className={taskTab === 'completed' ? 'active' : ''} onClick={() => setTaskTab('completed')}>Completed</button>
              </div>

              <div className="task-list">
                {visibleTasks.length ? visibleTasks.map((task) => {
                  const project = projects.find((item) => item.id === task.project)
                  return (
                    <article className={`task-row ${task.status === 'done' ? 'task-complete' : ''}`} key={task.id}>
                      <button type="button" className={`task-check ${task.status === 'done' ? 'checked' : ''}`} aria-label={task.status === 'done' ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} onClick={() => toggleTask(task.id)}>{task.status === 'done' && <Icon name="check" size={13} />}</button>
                      <div className="task-main"><strong>{task.title}</strong><span><i style={{ backgroundColor: project?.color }} />{project?.name}</span></div>
                      <span className={`priority priority-${task.priority.toLowerCase()}`}><i />{task.priority}</span>
                      <span className="task-date">{task.dueDate === today ? 'Today' : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(`${task.dueDate}T12:00:00`))}</span>
                      <button type="button" className="icon-button row-more" aria-label={`More options for ${task.title}`}><Icon name="more" size={18} /></button>
                    </article>
                  )
                }) : (
                  <div className="empty-state"><span className="empty-icon"><Icon name="check" size={22} /></span><strong>Nothing on your plate</strong><p>Enjoy the breathing room, or add a new task.</p><button className="text-button" type="button" onClick={openForm}>Create a task <Icon name="arrow" size={14} /></button></div>
                )}
              </div>
              <button className="add-task-row" type="button" onClick={openForm}><Icon name="plus" size={16} /> Add a task</button>
            </div>

            <aside className="right-rail">
              <section className="focus-card">
                <div className="focus-card-top"><span><Icon name="target" size={17} /> FOCUS SESSION</span><button type="button" className="icon-button light-more" aria-label="Focus session options"><Icon name="more" size={18} /></button></div>
                <h3>One thing at a time.</h3>
                <p>Give your best work the<br />attention it deserves.</p>
                <div className={`timer-ring ${focusRunning ? 'timer-active' : ''}`}><div><strong>{formattedTime}</strong><span>MINUTES</span></div></div>
                <button type="button" className="focus-start" onClick={() => setFocusRunning(!focusRunning)}><Icon name={focusRunning ? 'pause' : 'play'} size={15} />{focusRunning ? 'Pause session' : 'Start focus'}</button>
                <span className="focus-caption">25 min focus <i /> 5 min break</span>
              </section>

              <section className="projects-card">
                <div className="rail-heading"><div><p className="eyebrow">IN MOTION</p><h3>Your projects</h3></div><button type="button" className="icon-button" aria-label="View all projects" onClick={() => navigate('all')}><Icon name="arrow" size={17} /></button></div>
                <div className="project-progress-list">
                  {projects.map((project) => {
                    const projectTasks = tasks.filter((task) => task.project === project.id)
                    const complete = projectTasks.filter((task) => task.status === 'done').length
                    const percent = projectTasks.length ? Math.round((complete / projectTasks.length) * 100) : 0
                    return (
                      <button type="button" className="project-progress" key={project.id} onClick={() => navigate('project', project.id)}>
                        <span className="project-progress-icon" style={{ color: project.color, backgroundColor: `${project.color}18` }}><Icon name={project.icon} size={17} /></span>
                        <span className="project-progress-info"><strong>{project.name}</strong><small>{complete} of {projectTasks.length} tasks</small><span className="mini-track"><i style={{ width: `${percent}%`, backgroundColor: project.color }} /></span></span>
                        <span className="project-percent">{percent}%</span>
                      </button>
                    )
                  })}
                </div>
                <button className="all-projects" type="button" onClick={() => navigate('all')}>View all projects <Icon name="chevron" size={14} /></button>
              </section>
            </aside>
          </section>

          <footer className="page-footer"><span>Small steps, steady progress.</span><span>Made for your kind of focus <span className="footer-spark">✦</span></span></footer>
        </div>
      </main>

      {showTaskForm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowTaskForm(false) }}>
          <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-heading"><div><p className="eyebrow">MAKE IT HAPPEN</p><h2 id="modal-title">Create a task</h2></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={() => setShowTaskForm(false)}><Icon name="close" size={19} /></button></div>
            <form onSubmit={addTask}>
              <label className="form-field"><span>Task name</span><input autoFocus required maxLength={100} value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="What needs to get done?" /></label>
              <div className="form-row">
                <label className="form-field"><span>Project</span><select value={newProject} onChange={(event) => setNewProject(event.target.value)}>{projects.map((project) => <option value={project.id} key={project.id}>{project.name}</option>)}</select></label>
                <label className="form-field"><span>Priority</span><select value={newPriority} onChange={(event) => setNewPriority(event.target.value as Priority)}><option>Low</option><option>Medium</option><option>High</option></select></label>
              </div>
              <label className="form-field"><span>Due date</span><input type="date" value={newDueDate} onChange={(event) => setNewDueDate(event.target.value)} /></label>
              <div className="modal-actions"><button type="button" className="button button-quiet" onClick={() => setShowTaskForm(false)}>Cancel</button><button type="submit" className="button button-primary"><Icon name="plus" size={16} /> Add task</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

function NavItem({ icon, label, count, active, onClick }: { icon: IconName; label: string; count?: number; active: boolean; onClick: () => void }) {
  return <button type="button" aria-label={label} className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}><Icon name={icon} size={18} /><span>{label}</span>{count !== undefined && <span className="nav-count">{count}</span>}</button>
}

export default App

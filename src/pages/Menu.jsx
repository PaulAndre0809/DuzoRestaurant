import { useState } from 'react'
import { menuCategories } from '../data/menuData'
import './Menu.css'

const tagColors = {
  'Vegan': '#4a9e6e',
  'Vegetarian': '#7ab648',
  'Fish': '#4a90d9',
  'Raw': '#e07b39',
  'Hot': '#d94444',
  'Extra hot': '#b02020',
  'Mild': '#c9a030',
  'Eggs': '#e0b040',
  'Non-alcoholic': '#6a5acd',
}

function TagBadge({ tag }) {
  const color = tagColors[tag] || '#888'
  return <span className="tag-badge" style={{ background: color + '22', color, borderColor: color + '44' }}>{tag}</span>
}

function MenuItem({ item }) {
  return (
    <div className="menu-item">
      {item.img && (
        <div className="menu-item-img">
          <img src={item.img} alt={item.name} loading="lazy" />
        </div>
      )}
      <div className="menu-item-body">
        <div className="menu-item-header">
          <h4>{item.name}</h4>
          <span className="menu-item-price">AED {item.price}</span>
        </div>
        {item.description && <p className="menu-item-desc">{item.description}</p>}
        {item.tags && item.tags.length > 0 && (
          <div className="menu-item-tags">
            {item.tags.map(t => <TagBadge key={t} tag={t} />)}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('small-bites')

  const current = menuCategories.find(c => c.id === activeCategory)

  return (
    <div className="menu-page">
      {/* Hero */}
      <div className="menu-hero">
        <div className="menu-hero-bg" style={{ backgroundImage: `url(https://static.wixstatic.com/media/6e5a41_f5a5299592f14ef680f5a97ea6e80db2~mv2.jpg/v1/fill/w_1200,h_400,al_c,q_80/6e5a41_f5a5299592f14ef680f5a97ea6e80db2~mv2.jpg)` }} />
        <div className="menu-hero-overlay" />
        <div className="menu-hero-content">
          <p className="section-label" style={{color:'var(--gold-light)'}}>Japanese, Korean & Thai</p>
          <h1>Our Menu</h1>
          <p>Flavor bold · Sharing concept · Fresh & full of passion</p>
        </div>
      </div>

      {/* Menu Content */}
      <div className="menu-layout">
        {/* Sidebar Nav */}
        <aside className="menu-sidebar">
          <p className="sidebar-title">Categories</p>
          <nav>
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                className={`sidebar-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
                <span>{cat.items.length}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Items Panel */}
        <main className="menu-main">
          {current && (
            <>
              <div className="menu-category-header">
                <p className="section-label">{current.items.length} items</p>
                <h2>{current.name}</h2>
                <p className="menu-category-desc">{current.description}</p>
                <div className="section-divider-left"></div>
              </div>
              <div className="menu-items-grid">
                {current.items.map((item, i) => (
                  <MenuItem key={i} item={item} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

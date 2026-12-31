import { useEffect, useState } from 'react'
import { Combine, FileDown, FileType2, Images, PenLine, ImageDown, Scissors, FolderOpen, FileText, RotateCw, X, Undo2, Search, Download } from 'lucide-react'
import Demo from './Demo.jsx'
import { KlipMark } from '../products.jsx'

/* Klip, drawn like the real site. The file is a made-up one: nothing is read from the visitor's device. */
const RED = '#c9281c', BLUE = '#1766b5', TEAL = '#0c7a75', VIOLET = '#6b46c1'
/* what each tool does to the sample: the file it makes, and one line about it */
const TOOLS = { compress: ['Compress PDF', FileDown, RED, 'Annual report.pdf', '1.9 MB, it was 8.4 MB'], word: ['PDF to Word', FileType2, BLUE, 'Annual report.docx', '5 pages, ready to edit'], split: ['Split PDF', Scissors, RED, '5 files, one for each page', 'In one zip'], sign: ['Sign PDF', PenLine, TEAL, 'Annual report, signed.pdf', 'Your signature is on page 5'], merge: ['Merge PDF', Combine, RED], jpg: ['JPG to PDF', Images, RED], image: ['Compress image', ImageDown, VIOLET] }
const most = ['merge', 'compress', 'word', 'jpg', 'sign', 'image'], fits = ['compress', 'word', 'split', 'sign']
const Page = ({ n }) => <svg viewBox="0 0 90 120" aria-hidden="true"><path d="M0 0H70L90 20V120H0Z" fill="#fff" /><path d="M70 0V20H90Z" fill="#f2c9c5" /><path d="M12 20H50" stroke="#6b6a60" strokeWidth="6" />{n === 2 ? <path d="M18 100V66M36 100V46M54 100V76M72 100V36" stroke="#b5b4ae" strokeWidth="11" /> : n === 5 ? <path d="M12 38H76M12 46H66M14 92c8-20 10-16 12-4s8-14 12-8 6 6 16 0M12 98H50" fill="none" stroke="#6b6a60" strokeWidth="2" /> : <><path d="M12 36H78M12 44H72M12 52H76M12 60H52" stroke="#6b6a60" strokeWidth="2.5" />{n % 2 ? <path d="M12 72H78V104H12Z" fill="#b5b4ae" /> : <path d="M12 74H78M12 84H78M12 94H78M12 104H60" stroke="#b5b4ae" strokeWidth="4" />}</>}</svg>

function App({ say }) {
  const [file, setFile] = useState(false), [tool, setTool] = useState(null), [busy, setBusy] = useState(false), [pages, setPages] = useState([1, 2, 3, 4, 5].map((n) => [n, 0])), [old, setOld] = useState([])
  useEffect(() => { if (!busy) return; const t = setTimeout(() => setBusy(false), 1100); return () => clearTimeout(t) }, [busy])
  const change = (p) => { setOld([...old, pages]); setPages(p) }, use = (id) => { if (!fits.includes(id)) return say(TOOLS[id][0] + ' is in the full app'); setFile(true); setTool(id); setBusy(true) }
  const t = tool && TOOLS[tool]
  return <div className="dm-main kl" tabIndex="0" role="region" aria-label="Klip">
    <div className="kl-top"><header><p><KlipMark />Klip</p>{['PDF', 'Convert', 'Images', 'Sign and protect', 'Files'].map((x) => <button type="button" key={x} onClick={() => say(x + ' tools are in the full app')}>{x}</button>)}<span><Search size={14} aria-hidden="true" />Search tools</span></header>
      <p className="kl-h"><span>Too big to send.</span><span>Wrong format, wrong way up.</span>Klip fixes the file.</p><p className="kl-p">63 free tools for PDFs, pictures and documents. They run in your browser, so your files stay with you.</p></div>
    <div className="kl-card"><div className="kl-drop">{!file ? <><b>Drop a file here</b><small>Klip shows what it can do with it</small><button type="button" className="kl-btn" data-k="file" onClick={() => setFile(true)}><FolderOpen size={16} aria-hidden="true" />Use a sample file</button></>
      : <><span className="kl-file"><FileText size={26} aria-hidden="true" /></span><b>{t && !busy ? t[3] : 'Annual report.pdf'}</b><small aria-live="polite">{busy ? t[0] + ', working on it' : t ? t[4] : '8.4 MB, 5 pages'}</small>{busy ? <i className="kl-bar"><i /></i> : <p>{t && <button type="button" className="kl-btn" data-k="save" onClick={() => say('In Klip you sign up once, then every download is free')}><Download size={16} aria-hidden="true" />Download</button>}<button type="button" className="kl-plain" onClick={() => { setFile(false); setTool(null) }}>Start again</button></p>}</>}</div>
      <div className="kl-tools"><small>{file ? 'Works with this file' : 'Used most'}</small>{(file ? fits : most).map((id) => { const [name, I, c] = TOOLS[id]; return <button type="button" key={id} data-k={'tool-' + id} aria-pressed={file ? id === tool : undefined} onClick={() => use(id)}><I size={19} color={c} strokeWidth={1.6} aria-hidden="true" />{name}</button> })}</div></div>
    <div className="kl-board"><div><p><b>Pages where you want them</b><small>Turn a page or take it out</small></p><button type="button" className="kl-plain" data-k="undo" disabled={!old.length} onClick={() => { setPages(old.at(-1)); setOld(old.slice(0, -1)) }}><Undo2 size={15} aria-hidden="true" />Undo</button></div>
      <ul>{pages.map(([n, r], i) => <li key={n}><span style={{ rotate: r + 'deg' }}><Page n={n} /></span><p>Page {n}<button type="button" aria-label={'Turn page ' + n} data-k={'turn' + n} onClick={() => change(pages.map((p, k) => (k === i ? [n, r + 90] : p)))}><RotateCw size={14} /></button><button type="button" aria-label={'Take out page ' + n} data-k={'out' + n} disabled={pages.length === 1} onClick={() => change(pages.filter((_, k) => k !== i))}><X size={14} /></button></p></li>)}</ul></div>
  </div>
}
/* stays on the top part, so the big words are always in view */
const STORY = ['file', 'tool-compress', 'save', 'tool-word', 'tool-sign']
export default (p) => <Demo app={App} name="Klip" look="klip" story={STORY} {...p} />

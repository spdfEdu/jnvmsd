import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  GraduationCap,
  Link2,
  MapPin,
  Phone,
  Plus,
  Sparkles,
  Target,
  Trash2,
  User,
} from 'lucide-react';
import { Field } from './UI';

const HOUSES = ['Aravali', 'Nilgiri', 'Shivalik', 'Udaigiri'];
const BLOOD_GROUPS = ['A +ve', 'A -ve', 'B +ve', 'B -ve', 'AB +ve', 'AB -ve', 'O +ve', 'O -ve'];
const MAX_LIST_ROWS = 10;

/** Parse tilde-separated rows of pipe-separated columns into fixed-width arrays. */
function parseListRows(raw, cols) {
  const rows = String(raw || '')
    .split('~')
    .filter(Boolean)
    .slice(0, MAX_LIST_ROWS)
    .map((row) => {
      const cells = row.split('|').slice(0, cols).map((cell) => cell.trim());
      while (cells.length < cols) cells.push('');
      return cells;
    });
  return rows.length ? rows : [Array(cols).fill('')];
}

/** Serialize fixed-width row arrays back into the backend's "~" and "|" string format. */
function serializeListRows(rows) {
  return rows
    .map((cells) => cells.map((cell) => String(cell ?? '').replace(/[|~]/g, ' ').trim()))
    .filter((cells) => cells.some(Boolean))
    .slice(0, MAX_LIST_ROWS)
    .map((cells) => cells.join('|'))
    .join('~');
}

/** Convert "~"-delimited achievements into newline-separated lines for textarea editing. */
function parseAchievements(raw) {
  return String(raw || '')
    .split('~')
    .map((item) => item.trim())
    .filter(Boolean)
    .join('\n');
}

/** Convert newline-separated achievements back into "~"-delimited entries for the API. */
function serializeAchievements(raw) {
  return String(raw || '')
    .split(/\r?\n/)
    .map((item) => item.replace(/[|~]/g, ' ').trim())
    .filter(Boolean)
    .slice(0, MAX_LIST_ROWS)
    .join('~');
}

/** Wrap a form field with an optional "Private" indicator outside the accessible label. */
function PrivateField({ isPrivate = false, hint, children }) {
  return (
    <div className="alumni-field-group">
      {isPrivate && <span className="alumni-private-pill">Private</span>}
      {children}
      {hint && <span className="alumni-field-hint">{hint}</span>}
    </div>
  );
}

/** Render a repeatable section for education, employment, or JNV visit history. */
function RepeatableSection({
  title,
  icon: Icon,
  sectionClass,
  rows,
  onChangeRow,
  onAddRow,
  onRemoveRow,
  addLabel,
  emptyCols,
  renderRow,
}) {
  return (
    <section className={`alumni-form-section ${sectionClass}`}>
      <div className="alumni-section-head">
        <span className="alumni-section-label">
          <Icon size={18} aria-hidden="true" />
          <span>{title}</span>
        </span>
        {rows.length < MAX_LIST_ROWS && (
          <button type="button" className="secondary" onClick={() => onAddRow(emptyCols)}>
            <span className="alumni-flex-wrap">
              <Plus size={15} aria-hidden="true" />
              <span>{addLabel}</span>
            </span>
          </button>
        )}
      </div>

      <div className="alumni-stack-sm">
        {rows.map((row, idx) => (
          <div className="alumni-repeat-row" key={idx}>
            {renderRow(row, idx, (colIdx, val) => onChangeRow(idx, colIdx, val))}
            {rows.length > 1 && (
              <button
                type="button"
                className="danger"
                onClick={() => onRemoveRow(idx)}
              >
                <span className="alumni-flex-wrap">
                  <Trash2 size={14} aria-hidden="true" />
                  <span>Remove entry</span>
                </span>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Keep the complete alumni profile always in edit mode as a sectioned form ready to submit. */
export default function ProfileForm({ initial = {}, onSave }) {
  const [data, setData] = useState(initial);
  const [eduRows, setEduRows] = useState(() => parseListRows(initial.EduList, 6));
  const [workRows, setWorkRows] = useState(() => parseListRows(initial.WorkList, 5));
  const [visitRows, setVisitRows] = useState(() => parseListRows(initial.JnvVisits, 3));
  const [achievementsText, setAchievementsText] = useState(() =>
    parseAchievements(initial.Achievements)
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  /** Update one top-level profile field while preserving all other fields. */
  function update(key, value) {
    setData((current) => ({ ...current, [key]: value }));
  }

  /** Update one cell inside a repeatable list state array. */
  function updateListCell(setter, rowIdx, colIdx, value) {
    setter((prev) =>
      prev.map((row, r) =>
        r === rowIdx ? row.map((cell, c) => (c === colIdx ? value : cell)) : row
      )
    );
  }

  /** Append a blank row to a repeatable list section. */
  function addListRow(setter, cols) {
    setter((prev) =>
      prev.length >= MAX_LIST_ROWS ? prev : [...prev, Array(cols).fill('')]
    );
  }

  /** Remove one row from a repeatable list section. */
  function removeListRow(setter, rowIdx) {
    setter((prev) => prev.filter((_, idx) => idx !== rowIdx));
  }

  /** Serialize all sectioned fields and submit the complete editable profile. */
  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const payload = {
        ...data,
        EduList: serializeListRows(eduRows),
        WorkList: serializeListRows(workRows),
        JnvVisits: serializeListRows(visitRows),
        Achievements: serializeAchievements(achievementsText),
      };
      const result = await onSave(payload);
      setMessage(result.message || 'Saved.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="alumni-stack-md"
      onSubmit={save}
    >
      {/* Personal */}
      <section className="alumni-form-section alumni-section-personal">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <User size={18} aria-hidden="true" />
            <span>Personal</span>
          </span>
        </div>
        <div className="alumni-grid">
          <Field
            name="Name"
            label="Full name"
            required
            value={data.Name}
            onChange={(value) => update('Name', value)}
          />
          <PrivateField hint="Class XII pass-out year">
            <Field
              name="Batch"
              label="Batch year"
              type="number"
              required
              min={2008}
              max={2100}
              value={data.Batch}
              onChange={(value) => update('Batch', value)}
            />
          </PrivateField>
          <Field
            name="House"
            label="House"
            options={HOUSES}
            value={data.House}
            onChange={(value) => update('House', value)}
          />
          <Field
            name="BloodGroup"
            label="Blood group"
            options={BLOOD_GROUPS}
            value={data.BloodGroup}
            onChange={(value) => update('BloodGroup', value)}
          />
          <PrivateField isPrivate>
            <Field
              name="DOB"
              label="Date of birth"
              type="date"
              value={data.DOB}
              onChange={(value) => update('DOB', value)}
            />
          </PrivateField>
          <Field
            name="City"
            label="Current city"
            value={data.City}
            onChange={(value) => update('City', value)}
          />
        </div>
      </section>

      {/* Contact */}
      <section className="alumni-form-section alumni-section-contact">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <Phone size={18} aria-hidden="true" />
            <span>Contact</span>
          </span>
        </div>
        <div className="alumni-grid">
          <PrivateField isPrivate>
            <Field
              name="Phone"
              label="Phone"
              type="tel"
              value={data.Phone}
              onChange={(value) => update('Phone', value)}
            />
          </PrivateField>
          <PrivateField isPrivate>
            <Field
              name="Phone2"
              label="Alternate phone"
              type="tel"
              value={data.Phone2}
              onChange={(value) => update('Phone2', value)}
            />
          </PrivateField>
          <Field
            name="EmailId"
            label="Contact email"
            type="email"
            value={data.EmailId}
            onChange={(value) => update('EmailId', value)}
          />
        </div>
      </section>

      {/* Address */}
      <section className="alumni-form-section alumni-section-address">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <MapPin size={18} aria-hidden="true" />
            <span>Address</span>
          </span>
        </div>
        <div className="alumni-grid">
          <PrivateField isPrivate>
            <Field
              name="Address"
              label="Address"
              value={data.Address}
              onChange={(value) => update('Address', value)}
            />
          </PrivateField>
          <PrivateField isPrivate hint="6-digit Indian PIN code">
            <Field
              name="PinCode"
              label="Pin code"
              value={data.PinCode}
              onChange={(value) => update('PinCode', value)}
            />
          </PrivateField>
          <Field
            name="District"
            label="District"
            value={data.District}
            onChange={(value) => update('District', value)}
          />
        </div>
      </section>

      {/* Current status */}
      <section className="alumni-form-section alumni-section-status">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <Target size={18} aria-hidden="true" />
            <span>Current status</span>
          </span>
        </div>
        <div className="alumni-grid">
          <Field
            name="CurrentStatus"
            label="Current status"
            placeholder="Studying, Working, Research, Business…"
            value={data.CurrentStatus}
            onChange={(value) => update('CurrentStatus', value)}
          />
          <Field
            name="Occupation"
            label="Occupation"
            value={data.Occupation}
            onChange={(value) => update('Occupation', value)}
          />
          <Field
            name="HQD"
            label="Highest qualification"
            value={data.HQD}
            onChange={(value) => update('HQD', value)}
          />
        </div>
      </section>

      {/* Education history */}
      <RepeatableSection
        title="Education history"
        icon={GraduationCap}
        sectionClass="alumni-section-edu"
        rows={eduRows}
        addLabel="Add education"
        emptyCols={6}
        onChangeRow={(r, c, v) => updateListCell(setEduRows, r, c, v)}
        onAddRow={(cols) => addListRow(setEduRows, cols)}
        onRemoveRow={(r) => removeListRow(setEduRows, r)}
        renderRow={(row, idx, updateCell) => (
          <>
            <div className="alumni-grid">
              <Field
                label="Institute"
                placeholder="JNV Murshidabad"
                value={row[3]}
                onChange={(v) => updateCell(3, v)}
              />
              <Field
                label="Course / Class"
                placeholder="Class VI–XII, B.Tech, MBBS…"
                value={row[2]}
                onChange={(v) => updateCell(2, v)}
              />
              <Field
                label="From year"
                placeholder="2011"
                value={row[0]}
                onChange={(v) => updateCell(0, v)}
              />
              <Field
                label="To year"
                placeholder="2018"
                value={row[1]}
                onChange={(v) => updateCell(1, v)}
              />
              <Field
                label="City"
                value={row[4]}
                onChange={(v) => updateCell(4, v)}
              />
            </div>
            <label className="alumni-checkbox-row" htmlFor={`edu-highest-${idx}`}>
              <input
                id={`edu-highest-${idx}`}
                type="checkbox"
                checked={Boolean(row[5])}
                onChange={(e) => updateCell(5, e.target.checked ? 'Highest' : '')}
              />
              <span>Mark as highest qualification</span>
            </label>
          </>
        )}
      />

      {/* Employment history */}
      <RepeatableSection
        title="Employment history"
        icon={Briefcase}
        sectionClass="alumni-section-work"
        rows={workRows}
        addLabel="Add employment"
        emptyCols={5}
        onChangeRow={(r, c, v) => updateListCell(setWorkRows, r, c, v)}
        onAddRow={(cols) => addListRow(setWorkRows, cols)}
        onRemoveRow={(r) => removeListRow(setWorkRows, r)}
        renderRow={(row, _idx, updateCell) => (
          <div className="alumni-grid">
            <Field
              label="Organization / Company"
              value={row[2]}
              onChange={(v) => updateCell(2, v)}
            />
            <Field
              label="Position / Role"
              value={row[3]}
              onChange={(v) => updateCell(3, v)}
            />
            <Field
              label="From year"
              placeholder="2022"
              value={row[0]}
              onChange={(v) => updateCell(0, v)}
            />
            <Field
              label="To year"
              placeholder="Present"
              value={row[1]}
              onChange={(v) => updateCell(1, v)}
            />
            <Field
              label="City"
              value={row[4]}
              onChange={(v) => updateCell(4, v)}
            />
          </div>
        )}
      />

      {/* Extracurricular: JNV visits */}
      <RepeatableSection
        title="Extracurricular: JNV visits"
        icon={Award}
        sectionClass="alumni-section-visits"
        rows={visitRows}
        addLabel="Add JNV visit"
        emptyCols={3}
        onChangeRow={(r, c, v) => updateListCell(setVisitRows, r, c, v)}
        onAddRow={(cols) => addListRow(setVisitRows, cols)}
        onRemoveRow={(r) => removeListRow(setVisitRows, r)}
        renderRow={(row, _idx, updateCell) => (
          <div className="alumni-grid">
            <Field
              label="Year"
              placeholder="2024"
              value={row[0]}
              onChange={(v) => updateCell(0, v)}
            />
            <Field
              label="Visit / Activity"
              placeholder="Alumni talk, sports meet, reunion…"
              value={row[1]}
              onChange={(v) => updateCell(1, v)}
            />
            <Field
              label="Details"
              value={row[2]}
              onChange={(v) => updateCell(2, v)}
            />
          </div>
        )}
      />

      {/* Social */}
      <section className="alumni-form-section alumni-section-social">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <Link2 size={18} aria-hidden="true" />
            <span>Social</span>
          </span>
        </div>
        <div className="alumni-grid">
          <Field
            name="fb"
            label="Facebook (username or link)"
            value={data.fb}
            onChange={(value) => update('fb', value)}
          />
          <Field
            name="insta"
            label="Instagram (username or link)"
            value={data.insta}
            onChange={(value) => update('insta', value)}
          />
          <Field
            name="linkedin"
            label="LinkedIn"
            value={data.linkedin}
            onChange={(value) => update('linkedin', value)}
          />
          <Field
            name="twitter"
            label="Twitter / X"
            value={data.twitter}
            onChange={(value) => update('twitter', value)}
          />
          <Field
            name="youtube"
            label="YouTube"
            value={data.youtube}
            onChange={(value) => update('youtube', value)}
          />
        </div>
      </section>

      {/* About you */}
      <section className="alumni-form-section alumni-section-about">
        <div className="alumni-section-head">
          <span className="alumni-section-label">
            <Sparkles size={18} aria-hidden="true" />
            <span>About you</span>
          </span>
        </div>
        <Field
          name="Bio"
          label="A few lines about you"
          multiline
          maxLength={400}
          value={data.Bio}
          onChange={(value) => update('Bio', value)}
        />
        <div className="alumni-grid">
          <Field
            name="Skills"
            label="Skills (comma separated)"
            maxLength={300}
            value={data.Skills}
            onChange={(value) => update('Skills', value)}
          />
          <Field
            name="Languages"
            label="Languages known (comma separated)"
            maxLength={200}
            value={data.Languages}
            onChange={(value) => update('Languages', value)}
          />
        </div>
        <Field
          name="Achievements"
          label="Achievements (one per line)"
          multiline
          value={achievementsText}
          onChange={setAchievementsText}
        />
        <Field
          name="Memories"
          label="Favourite memories of Navodaya"
          multiline
          maxLength={1200}
          value={data.Memories}
          onChange={(value) => update('Memories', value)}
        />
      </section>

      {/* Submit bar */}
      <div className="alumni-glass alumni-panel-pad-sm alumni-stack-sm">
        <p className="alumni-muted">
          Most changes go live on the site right away; changing your name or batch needs admin approval. Private fields (like DOB, phone, and address) are only shown to admins and core members.
        </p>
        <div className="alumni-flex-wrap">
          <button disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
        </div>
        {message && (
          <p role="status" className="alumni-notice">
            {message}
          </p>
        )}
        {error && (
          <p role="alert" className="alumni-notice">
            {error}
          </p>
        )}
      </div>
    </motion.form>
  );
}

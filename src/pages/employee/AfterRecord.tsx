import { useState, type FormEvent } from 'react';
import { apiRequest } from '../../services/apiClient';
import { Icon } from '../../ui/Icon';
import { errorText } from '../../lib/errorText';

const firstName = (name: string) => name.split(' ')[0];

/** The two small links under Done: "Add a note" and "I am not Juan". */
export function AfterRecord({
  token,
  name,
  onUndone,
}: {
  token: string;
  name: string;
  onUndone: () => void;
}) {
  const [writing, setWriting] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(path: string, body: object, then: () => void) {
    setBusy(true);
    setMessage('');
    try {
      await apiRequest(path, { method: 'POST', body: JSON.stringify(body) });
      then();
    } catch (reason) {
      setMessage(errorText(reason));
    } finally {
      setBusy(false);
    }
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = String(new FormData(event.currentTarget).get('note'));
    void send('/attendance/note', { token, note }, () => {
      setWriting(false);
      setMessage('Note saved.');
    });
  }

  return (
    <>
      {writing ? (
        <form className="note-form" onSubmit={saveNote}>
          <input
            className="input"
            name="note"
            aria-label="Note"
            placeholder="Example: bought supplies"
            maxLength={300}
            autoFocus
            required
          />
          <button type="submit" className="button plain" disabled={busy}>
            Save
          </button>
        </form>
      ) : (
        <div className="result-links">
          <button type="button" className="link-button" onClick={() => setWriting(true)}>
            <Icon name="plus" size={20} />
            Add a note
          </button>
          <button
            type="button"
            className="link-button"
            disabled={busy}
            onClick={() => void send('/attendance/undo', { token }, onUndone)}
          >
            I am not {firstName(name)}
          </button>
        </div>
      )}
      <p role="status" style={{ textAlign: 'center' }}>
        {message}
      </p>
    </>
  );
}

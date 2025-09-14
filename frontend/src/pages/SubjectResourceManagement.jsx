
import React, { useState } from "react";
import "../SubjectResourceManagement.css";

const SubjectResourceManagement = () => {
  // -------- Notes --------
  const [subjects, setSubjects] = useState([]);
  const [subjectInput, setSubjectInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [file, setFile] = useState(null);
  const [selectedSubjectIndex, setSelectedSubjectIndex] = useState(null);

  const addSubject = () => {
    if (subjectInput.trim() === "") return;
    setSubjects([...subjects, { name: subjectInput, notes: [] }]);
    setSubjectInput("");
  };

  const addNote = (index) => {
    if (noteInput.trim() === "" && !file) return;

    const updatedSubjects = [...subjects];
    updatedSubjects[index].notes.push({
      text: noteInput,
      file: file ? URL.createObjectURL(file) : null,
      filename: file ? file.name : null,
    });

    setSubjects(updatedSubjects);
    setNoteInput("");
    setFile(null);
  };

  const deleteNote = (subIndex, noteIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subIndex].notes.splice(noteIndex, 1);
    setSubjects(updatedSubjects);
  };

  // -------- Resources --------
  const [topics, setTopics] = useState([]);
  const [topicInput, setTopicInput] = useState("");
  const [resourceInput, setResourceInput] = useState("");

  const addTopic = () => {
    if (topicInput.trim() === "") return;
    setTopics([...topics, { name: topicInput, links: [] }]);
    setTopicInput("");
  };

  const addResource = (index) => {
    if (resourceInput.trim() === "") return;
    const updatedTopics = [...topics];
    updatedTopics[index].links.push(resourceInput);
    setTopics(updatedTopics);
    setResourceInput("");
  };

  const deleteResource = (topicIndex, linkIndex) => {
    const updatedTopics = [...topics];
    updatedTopics[topicIndex].links.splice(linkIndex, 1);
    setTopics(updatedTopics);
  };

  // -------- Flashcards --------
  const [flashcards, setFlashcards] = useState([]);
  const [flashTerm, setFlashTerm] = useState("");
  const [flashDefinition, setFlashDefinition] = useState("");

  const addFlashcard = () => {
    if (flashTerm.trim() === "" || flashDefinition.trim() === "") return;
    setFlashcards([...flashcards, { term: flashTerm, definition: flashDefinition }]);
    setFlashTerm("");
    setFlashDefinition("");
  };

  const deleteFlashcard = (index) => {
    setFlashcards(flashcards.filter((_, i) => i !== index));
  };

  return (
    <div className="subject-resource-container">
      <header className="sr-header">
        <h1>📚 Subject & Resource Management</h1>
        <p>Organize notes, PDFs, links, and flashcards for quick access & revision.</p>
      </header>

      {/* Notes Section */}
      <section className="sr-section">
        <h2>📝 Subject-Wise Notes (with PDF Upload)</h2>
        <div className="input-area">
          <input
            type="text"
            placeholder="Add Subject"
            value={subjectInput}
            onChange={(e) => setSubjectInput(e.target.value)}
          />
          <button onClick={addSubject}>Add Subject</button>
        </div>

        <div className="subjects-list">
          {subjects.map((subject, subIndex) => (
            <div key={subIndex} className="subject-block">
              <h3>{subject.name}</h3>
              <div className="input-area">
                <input
                  type="text"
                  placeholder="Add note text..."
                  value={selectedSubjectIndex === subIndex ? noteInput : ""}
                  onChange={(e) => {
                    setSelectedSubjectIndex(subIndex);
                    setNoteInput(e.target.value);
                  }}
                />
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => {
                    setSelectedSubjectIndex(subIndex);
                    setFile(e.target.files[0]);
                  }}
                />
                <button onClick={() => addNote(subIndex)}>Add Note</button>
              </div>
              <ul>
                {subject.notes.map((note, noteIndex) => (
                  <li key={noteIndex}>
                    {note.text && <span>{note.text}</span>}
                    {note.file && (
                      <a href={note.file} target="_blank" rel="noopener noreferrer">
                        📄 {note.filename}
                      </a>
                    )}
                    <button onClick={() => deleteNote(subIndex, noteIndex)}>🗑 Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section className="sr-section">
        <h2>🔗 Topic-Wise Resource Links</h2>
        <div className="input-area">
          <input
            type="text"
            placeholder="Add Topic"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
          />
          <button onClick={addTopic}>Add Topic</button>
        </div>

        <div className="topics-list">
          {topics.map((topic, tIndex) => (
            <div key={tIndex} className="topic-block">
              <h3>{topic.name}</h3>
              <div className="input-area">
                <input
                  type="text"
                  placeholder="Add link for this topic..."
                  value={resourceInput}
                  onChange={(e) => setResourceInput(e.target.value)}
                />
                <button onClick={() => addResource(tIndex)}>Add Link</button>
              </div>
              <ul>
                {topic.links.map((link, lIndex) => (
                  <li key={lIndex}>
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {link}
                    </a>
                    <button onClick={() => deleteResource(tIndex, lIndex)}>🗑 Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Flashcards Section */}
      <section className="sr-section">
        <h2>📖 Flashcards</h2>
        <div className="input-area">
          <input
            type="text"
            placeholder="Question"
            value={flashTerm}
            onChange={(e) => setFlashTerm(e.target.value)}
          />
          <input
            type="text"
            placeholder="Answer"
            value={flashDefinition}
            onChange={(e) => setFlashDefinition(e.target.value)}
          />
          <button onClick={addFlashcard}>Add</button>
        </div>
        <div className="flashcards">
          {flashcards.map((fc, i) => (
            <div key={i} className="flashcard">
              <h4>{fc.term}</h4>
              <p>{fc.definition}</p>
              <button onClick={() => deleteFlashcard(i)}>🗑 Delete</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SubjectResourceManagement;







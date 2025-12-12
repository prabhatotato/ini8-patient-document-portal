// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import { API_BASE_URL } from './api'

// function App() {
//   const [file, setFile] = useState(null)
//   const [message, setMessage] = useState('')
//   const [error, setError] = useState('')
//   const [isUploading, setIsUploading] = useState(false)
//   const [documents, setDocuments] = useState([])
//   const [isLoadingDocs, setIsLoadingDocs] = useState(false)

//   const fetchDocuments = async () => {
//     try {
//       setIsLoadingDocs(true)
//       const response = await axios.get(`${API_BASE_URL}/documents`)
//       setDocuments(response.data)
//     } catch (err) {
//       console.error(err)
//       setError('Failed to load documents list.')
//     } finally {
//       setIsLoadingDocs(false)
//     }
//   }

//   useEffect(() => {
//     fetchDocuments()
//   }, [])

//   const handleFileChange = (event) => {
//     setMessage('')
//     setError('')
//     const selectedFile = event.target.files[0]

//     if (!selectedFile) {
//       setFile(null)
//       return
//     }

//     if (selectedFile.type !== 'application/pdf') {
//       setFile(null)
//       setError('Only PDF files are allowed.')
//       return
//     }

//     setFile(selectedFile)
//   }

//   const handleUpload = async (event) => {
//     event.preventDefault()
//     setMessage('')
//     setError('')

//     if (!file) {
//       setError('Please select a PDF file to upload.')
//       return
//     }

//     const formData = new FormData()
//     formData.append('file', file)

//     try {
//       setIsUploading(true)

//       const response = await axios.post(
//         `${API_BASE_URL}/documents/upload`,
//         formData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       )

//       setMessage(`Uploaded: ${response.data.filename}`)
//       setFile(null)

//       // Refresh list
//       fetchDocuments()
//     } catch (err) {
//       console.error(err)
//       if (err.response?.data?.error) {
//         setError(err.response.data.error)
//       } else {
//         setError('Failed to upload file.')
//       }
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   const handleDelete = async (id) => {
//     setMessage('')
//     setError('')

//     const confirmDelete = window.confirm('Are you sure you want to delete this document?')
//     if (!confirmDelete) return

//     try {
//       await axios.delete(`${API_BASE_URL}/documents/${id}`)
//       setMessage('Document deleted successfully.')
//       // Refresh list
//       fetchDocuments()
//     } catch (err) {
//       console.error(err)
//       if (err.response?.data?.error) {
//         setError(err.response.data.error)
//       } else {
//         setError('Failed to delete document.')
//       }
//     }
//   }

//   return (
//     <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
//       <h1>Patient Document Portal</h1>

//       {/* Upload form */}
//       <form onSubmit={handleUpload} style={{ marginTop: '1rem' }}>
//         <div style={{ marginBottom: '0.5rem' }}>
//           <label>
//             Select PDF:{' '}
//             <input
//               type="file"
//               accept="application/pdf"
//               onChange={handleFileChange}
//             />
//           </label>
//         </div>

//         <button type="submit" disabled={isUploading}>
//           {isUploading ? 'Uploading...' : 'Upload'}
//         </button>
//       </form>

//       {message && (
//         <p style={{ color: 'green', marginTop: '1rem' }}>
//           {message}
//         </p>
//       )}
//       {error && (
//         <p style={{ color: 'red', marginTop: '1rem' }}>
//           {error}
//         </p>
//       )}

//       <hr style={{ margin: '2rem 0' }} />

//       {/* Documents list */}
//       <h2>Uploaded Documents</h2>

//       {isLoadingDocs ? (
//         <p>Loading documents...</p>
//       ) : documents.length === 0 ? (
//         <p>No documents uploaded yet.</p>
//       ) : (
//         <table
//           style={{
//             width: '100%',
//             borderCollapse: 'collapse',
//             marginTop: '0.5rem',
//           }}
//         >
//           <thead>
//             <tr>
//               <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>File name</th>
//               <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Size (KB)</th>
//               <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Uploaded at</th>
//               <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {documents.map((doc) => (
//               <tr key={doc.id}>
//                 <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
//                   {doc.filename}
//                 </td>
//                 <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
//                   {(doc.filesize / 1024).toFixed(1)}
//                 </td>
//                 <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
//                   {new Date(doc.created_at).toLocaleString()}
//                 </td>
//                 <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
//                   <a
//                     href={`${API_BASE_URL}/documents/${doc.id}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     style={{ marginRight: '0.5rem' }}
//                   >
//                     Download
//                   </a>
//                   <button onClick={() => handleDelete(doc.id)}>
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   )
// }

// export default App

import { useState, useEffect } from 'react'
import axios from 'axios'
import { API_BASE_URL } from './api'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [documents, setDocuments] = useState([])
  const [isLoadingDocs, setIsLoadingDocs] = useState(false)

  const fetchDocuments = async () => {
    try {
      setIsLoadingDocs(true)
      const response = await axios.get(`${API_BASE_URL}/documents`)
      setDocuments(response.data)
    } catch (err) {
      console.error(err)
      setError('Failed to load documents list.')
    } finally {
      setIsLoadingDocs(false)
    }
  }

  useEffect(() => {
    fetchDocuments()
  }, [])

  const handleFileChange = (event) => {
    setMessage('')
    setError('')
    const selectedFile = event.target.files[0]

    if (!selectedFile) {
      setFile(null)
      return
    }

    if (selectedFile.type !== 'application/pdf') {
      setFile(null)
      setError('Only PDF files are allowed.')
      return
    }

    setFile(selectedFile)
  }

  const handleUpload = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!file) {
      setError('Please select a PDF file to upload.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      setIsUploading(true)

      const response = await axios.post(
        `${API_BASE_URL}/documents/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      setMessage(`Uploaded: ${response.data.filename}`)
      setFile(null)

      // Refresh list
      fetchDocuments()
    } catch (err) {
      console.error(err)
      if (err.response?.data?.error) {
        setError(err.response.data.error)
      } else {
        setError('Failed to upload file.')
      }
    } finally {
      setIsUploading(false)
    }
  }

  const handleDelete = async (id) => {
    setMessage('')
    setError('')

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this document?'
    )
    if (!confirmDelete) return

    try {
      await axios.delete(`${API_BASE_URL}/documents/${id}`)
      setMessage('Document deleted successfully.')
      // Refresh list
      fetchDocuments()
    } catch (err) {
      console.error(err)
      if (err.response?.data?.error) {
        setError(err.response.data.error)
      } else {
        setError('Failed to delete document.')
      }
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Patient Document Portal</h1>
        <p className="app-subtitle">
          Upload, view, download, and manage your medical PDFs.
        </p>
      </header>

      <main className="app-main">
        {/* Upload Card */}
        <section className="card upload-card">
          <h2 className="card-title">Upload a PDF</h2>
          <form onSubmit={handleUpload} className="upload-form">
  <div className="form-row">
    <label className="file-label">
      <span>Select PDF</span>
      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="file-input"
      />
    </label>

    {/* Show file name if selected */}
    {file && <span className="file-name">{file.name}</span>}
  </div>

  <button
    type="submit"
    disabled={isUploading}
    className="btn primary-btn"
  >
    {isUploading ? 'Uploading…' : 'Upload'}
  </button>
</form>


          {message && <p className="status status-success">{message}</p>}
          {error && <p className="status status-error">{error}</p>}
        </section>

        {/* Documents List Card */}
        <section className="card docs-card">
          <div className="card-header-row">
            <h2 className="card-title">Uploaded Documents</h2>
            <button
              className="btn ghost-btn"
              type="button"
              onClick={fetchDocuments}
              disabled={isLoadingDocs}
            >
              {isLoadingDocs ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>

          {isLoadingDocs ? (
            <p className="muted">Loading documents…</p>
          ) : documents.length === 0 ? (
            <p className="muted">No documents uploaded yet.</p>
          ) : (
            <div className="table-wrapper">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>File name</th>
                    <th>Size (KB)</th>
                    <th>Uploaded at</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.id}>
                      <td className="filename-cell">{doc.filename}</td>
                      <td>{(doc.filesize / 1024).toFixed(1)}</td>
                      <td>{new Date(doc.created_at).toLocaleString()}</td>
                      <td>
                        <div className="actions">
                          <a
                            href={`${API_BASE_URL}/documents/${doc.id}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn link-btn"
                          >
                            Download
                          </a>
                          <button
                            type="button"
                            className="btn danger-btn"
                            onClick={() => handleDelete(doc.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App

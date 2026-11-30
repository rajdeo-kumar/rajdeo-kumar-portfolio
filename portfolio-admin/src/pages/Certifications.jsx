import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, Award, ExternalLink } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { certificationApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Certifications() {
  const { data: certs, loading, refetch } = useApi(certificationApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => { reset({}); setEditing(null); setShowForm(true) }
  const openEdit = (c) => { setEditing(c); reset(c); setShowForm(true) }

  const onSubmit = async (data) => {
    try {
      if (editing) { await certificationApi.update(editing.id, data); toast.success('Certification updated!') }
      else { await certificationApi.create(data); toast.success('Certification added!') }
      setShowForm(false); refetch()
    } catch { toast.error('Operation failed') }
  }

  const handleDelete = async () => {
    try { await certificationApi.delete(deleteId); toast.success('Deleted'); setDeleteId(null); refetch() }
    catch { toast.error('Delete failed') }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{certs?.length ?? 0} certification(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Certification</button>
      </div>

      {!certs?.length ? (
        <EmptyState icon={Award} title="No certifications yet" description="Add your certifications and badges"
          action={<button onClick={openCreate} className="btn-primary">Add Certification</button>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map(c => (
            <div key={c.id} className="card hover:border-white/10 transition-colors group">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award size={22} className="text-yellow-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm leading-tight">{c.name}</h3>
                  <p className="text-accent text-xs mt-0.5">{c.issuer}</p>
                </div>
              </div>
              <div className="text-xs text-gray-500 space-y-1 mb-3">
                <p>Issued: {formatDate(c.issueDate)}</p>
                {c.expiryDate && <p>Expires: {formatDate(c.expiryDate)}</p>}
                {c.credentialId && <p>ID: {c.credentialId}</p>}
              </div>
              {c.description && <p className="text-xs text-gray-400 line-clamp-2 mb-3">{c.description}</p>}
              <div className="flex items-center justify-between">
                {c.credentialUrl
                  ? <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="text-xs text-accent hover:underline flex items-center gap-1"><ExternalLink size={11}/>Verify</a>
                  : <span />
                }
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(c)} className="btn-secondary py-1 px-2 text-xs"><Edit2 size={12}/></button>
                  <button onClick={() => setDeleteId(c.id)} className="btn-danger py-1 px-2 text-xs"><Trash2 size={12}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Certification' : 'Add Certification'} size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Certification Name *</label>
            <input {...register('name', { required: true })} className="input" placeholder="AWS Certified Developer" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Issuer *</label>
            <input {...register('issuer', { required: true })} className="input" placeholder="Amazon Web Services" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Issue Date</label>
              <input {...register('issueDate')} type="date" className="input" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Expiry Date</label>
              <input {...register('expiryDate')} type="date" className="input" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Credential ID</label>
            <input {...register('credentialId')} className="input" placeholder="CERT-12345" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Credential URL</label>
            <input {...register('credentialUrl')} className="input" placeholder="https://verify.cert.com/..." />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Description</label>
            <textarea {...register('description')} rows={2} className="input resize-none" placeholder="Brief description..." />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Certification'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Certification" message="Remove this certification?" />
    </div>
  )
}

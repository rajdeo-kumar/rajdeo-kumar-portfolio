import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, Briefcase, MapPin, ExternalLink } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { experienceApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Experience() {
  const { data: experiences, loading, refetch } = useApi(experienceApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm()
  const isCurrent = watch('isCurrent')

  const openCreate = () => { reset({ isCurrent: false }); setEditing(null); setShowForm(true) }
  const openEdit = (e) => { setEditing(e); reset(e); setShowForm(true) }

  const onSubmit = async (data) => {
    const payload = { ...data, isCurrent: data.isCurrent === 'true' || data.isCurrent === true }
    try {
      if (editing) { await experienceApi.update(editing.id, payload); toast.success('Experience updated!') }
      else { await experienceApi.create(payload); toast.success('Experience added!') }
      setShowForm(false); refetch()
    } catch { toast.error('Operation failed') }
  }

  const handleDelete = async () => {
    try { await experienceApi.delete(deleteId); toast.success('Deleted'); setDeleteId(null); refetch() }
    catch { toast.error('Delete failed') }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{experiences?.length ?? 0} experience(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Experience</button>
      </div>

      {!experiences?.length ? (
        <EmptyState icon={Briefcase} title="No experience yet" description="Add your work history"
          action={<button onClick={openCreate} className="btn-primary">Add Experience</button>} />
      ) : (
        <div className="space-y-3">
          {experiences.map(e => (
            <div key={e.id} className="card hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-dark-300 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-white">{e.position}</h3>
                      {e.isCurrent && <span className="badge bg-green-500/10 text-green-400">Current</span>}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-accent mb-1">
                      {e.companyUrl
                        ? <a href={e.companyUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">{e.company}<ExternalLink size={12}/></a>
                        : <span>{e.company}</span>
                      }
                      {e.location && <span className="flex items-center gap-1 text-gray-500 text-xs"><MapPin size={12}/>{e.location}</span>}
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatDate(e.startDate)} – {e.isCurrent ? 'Present' : formatDate(e.endDate)}
                    </p>
                    {e.description && <p className="text-sm text-gray-400 line-clamp-2">{e.description}</p>}
                    {e.technologies && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {e.technologies.split(',').slice(0, 5).map(t => (
                          <span key={t} className="badge bg-accent/10 text-accent">{t.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(e)} className="btn-secondary py-1.5 px-3"><Edit2 size={14}/></button>
                  <button onClick={() => setDeleteId(e.id)} className="btn-danger py-1.5 px-3"><Trash2 size={14}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Experience' : 'Add Experience'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Position *</label>
              <input {...register('position', { required: true })} className="input" placeholder="Senior Developer" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Company *</label>
              <input {...register('company', { required: true })} className="input" placeholder="Company Name" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Location</label>
              <input {...register('location')} className="input" placeholder="Mumbai, India" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Company URL</label>
              <input {...register('companyUrl')} className="input" placeholder="https://company.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Description</label>
            <textarea {...register('description')} rows={3} className="input resize-none" placeholder="Describe your role..." />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Technologies</label>
            <input {...register('technologies')} className="input" placeholder="React, Java, PostgreSQL" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Start Date *</label>
              <input {...register('startDate', { required: true })} type="date" className="input" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">End Date</label>
              <input {...register('endDate')} type="date" className="input" disabled={isCurrent === 'true' || isCurrent === true} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Currently Working</label>
              <select {...register('isCurrent')} className="input">
                <option value={false}>No</option>
                <option value={true}>Yes</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Experience'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Experience" message="Remove this experience entry?" />
    </div>
  )
}

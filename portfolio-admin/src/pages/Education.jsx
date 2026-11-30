import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, GraduationCap } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { educationApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Education() {
  const { data: educations, loading, refetch } = useApi(educationApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => { reset({}); setEditing(null); setShowForm(true) }
  const openEdit = (e) => { setEditing(e); reset(e); setShowForm(true) }

  const onSubmit = async (data) => {
    try {
      if (editing) { await educationApi.update(editing.id, data); toast.success('Education updated!') }
      else { await educationApi.create(data); toast.success('Education added!') }
      setShowForm(false); refetch()
    } catch { toast.error('Operation failed') }
  }

  const handleDelete = async () => {
    try { await educationApi.delete(deleteId); toast.success('Deleted'); setDeleteId(null); refetch() }
    catch { toast.error('Delete failed') }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{educations?.length ?? 0} education(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Education</button>
      </div>

      {!educations?.length ? (
        <EmptyState icon={GraduationCap} title="No education yet" description="Add your educational background"
          action={<button onClick={openCreate} className="btn-primary">Add Education</button>} />
      ) : (
        <div className="space-y-3">
          {educations.map(e => (
            <div key={e.id} className="card hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-dark-300 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <GraduationCap size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{e.degree} in {e.fieldOfStudy}</h3>
                    <p className="text-sm text-accent mb-0.5">{e.institution}</p>
                    <p className="text-xs text-gray-500 mb-2">{formatDate(e.startDate)} – {formatDate(e.endDate)}</p>
                    {e.grade && <p className="text-xs text-gray-400">Grade: {e.grade}</p>}
                    {e.description && <p className="text-sm text-gray-400 line-clamp-2 mt-1">{e.description}</p>}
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

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Education' : 'Add Education'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Degree *</label>
              <input {...register('degree', { required: true })} className="input" placeholder="Bachelor of Technology" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Field of Study *</label>
              <input {...register('fieldOfStudy', { required: true })} className="input" placeholder="Computer Science" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Institution *</label>
              <input {...register('institution', { required: true })} className="input" placeholder="University Name" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Grade / CGPA</label>
              <input {...register('grade')} className="input" placeholder="9.0 / 10" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Start Date *</label>
              <input {...register('startDate', { required: true })} type="date" className="input" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">End Date</label>
              <input {...register('endDate')} type="date" className="input" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Description</label>
            <textarea {...register('description')} rows={2} className="input resize-none" placeholder="Additional details..." />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Education'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Education" message="Remove this education entry?" />
    </div>
  )
}

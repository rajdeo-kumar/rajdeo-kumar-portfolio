import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, Code2 } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { skillsApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Tools', 'Cloud', 'Other']

export default function Skills() {
  const { data: skills, loading, refetch } = useApi(skillsApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => { reset({}); setEditing(null); setShowForm(true) }
  const openEdit = (s) => { setEditing(s); reset(s); setShowForm(true) }

  const onSubmit = async (data) => {
    const payload = { ...data, proficiency: Number(data.proficiency), sortOrder: Number(data.sortOrder || 0) }
    try {
      if (editing) {
        await skillsApi.update(editing.id, payload)
        toast.success('Skill updated!')
      } else {
        await skillsApi.create(payload)
        toast.success('Skill added!')
      }
      setShowForm(false)
      refetch()
    } catch { toast.error('Operation failed') }
  }

  const handleDelete = async () => {
    try {
      await skillsApi.delete(deleteId)
      toast.success('Skill deleted')
      setDeleteId(null)
      refetch()
    } catch { toast.error('Delete failed') }
  }

  // Group by category
  const grouped = skills?.reduce((acc, s) => {
    const cat = s.category || 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(s)
    return acc
  }, {})

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{skills?.length ?? 0} skill(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Skill</button>
      </div>

      {!skills?.length ? (
        <EmptyState icon={Code2} title="No skills yet" description="Add your technical skills" action={
          <button onClick={openCreate} className="btn-primary">Add First Skill</button>
        } />
      ) : (
        Object.entries(grouped || {}).map(([category, items]) => (
          <div key={category} className="card">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              {category}
              <span className="badge bg-white/5 text-gray-400">{items.length}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {items.map(s => (
                <div key={s.id} className="bg-dark-300 rounded-lg p-3 flex items-center gap-3 group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">{s.name}</span>
                      <span className="text-xs text-gray-400">{s.proficiency}%</span>
                    </div>
                    <div className="h-1.5 bg-dark-400 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-500"
                        style={{ width: `${s.proficiency}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(s)} className="p-1.5 text-gray-400 hover:text-white rounded"><Edit2 size={13} /></button>
                    <button onClick={() => setDeleteId(s.id)} className="p-1.5 text-gray-400 hover:text-red-400 rounded"><Trash2 size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Skill' : 'Add Skill'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Skill Name *</label>
              <input {...register('name', { required: true })} className="input" placeholder="React.js" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Category *</label>
              <select {...register('category', { required: true })} className="input">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Proficiency (0-100) *</label>
              <input {...register('proficiency', { required: true, min: 0, max: 100 })} type="number" className="input" placeholder="85" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Sort Order</label>
              <input {...register('sortOrder')} type="number" className="input" placeholder="0" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Icon (class/emoji)</label>
            <input {...register('icon')} className="input" placeholder="devicon-react-original" />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Skill'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Skill" message="Remove this skill from your portfolio?" />
    </div>
  )
}

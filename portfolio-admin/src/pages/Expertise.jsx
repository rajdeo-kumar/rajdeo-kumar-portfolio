import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, BrainCircuit } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { expertiseApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

function parseHighlights(text) {
  if (!text) return []
  return text
    .split('\n')
    .map(line => line.replace(/^[\s.*\-·]+/, '').trim())
    .filter(Boolean)
}

export default function Expertise() {
  const { data: expertiseList, loading, refetch } = useApi(expertiseApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => {
    reset({ sortOrder: 0 })
    setEditing(null)
    setShowForm(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    reset(item)
    setShowForm(true)
  }

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      title: data.title?.trim(),
      experienceYears: data.experienceYears?.trim(),
      highlights: data.highlights?.trim(),
      sortOrder: Number(data.sortOrder || 0),
    }

    try {
      if (editing) {
        await expertiseApi.update(editing.id, payload)
        toast.success('Expertise updated!')
      } else {
        await expertiseApi.create(payload)
        toast.success('Expertise added!')
      }
      setShowForm(false)
      refetch()
    } catch {
      toast.error('Operation failed')
    }
  }

  const handleDelete = async () => {
    try {
      await expertiseApi.delete(deleteId)
      toast.success('Expertise deleted')
      setDeleteId(null)
      refetch()
    } catch {
      toast.error('Delete failed')
    }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{expertiseList?.length ?? 0} expertise item(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Expertise</button>
      </div>

      {!expertiseList?.length ? (
        <EmptyState
          icon={BrainCircuit}
          title="No expertise entries yet"
          description="Add core expertise and highlights for your portfolio."
          action={<button onClick={openCreate} className="btn-primary">Add Expertise</button>}
        />
      ) : (
        <div className="space-y-4">
          {expertiseList.map(item => (
            <div key={item.id} className="card hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <span className="badge bg-primary/10 text-primary">{item.experienceYears}</span>
                    <span className="badge bg-white/5 text-gray-400">Order: {item.sortOrder ?? 0}</span>
                  </div>
                  <ul className="space-y-1">
                    {parseHighlights(item.highlights).map((line, idx) => (
                      <li key={`${item.id}-${idx}`} className="text-sm text-gray-400 flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(item)} className="btn-secondary py-1.5 px-3"><Edit2 size={14} /></button>
                  <button onClick={() => setDeleteId(item.id)} className="btn-danger py-1.5 px-3"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Expertise' : 'Add Expertise'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Expertise Title *</label>
              <input {...register('title', { required: true })} className="input" placeholder="Spring Boot & Microservices" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Experience *</label>
              <input {...register('experienceYears', { required: true })} className="input" placeholder="5+ Years" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Highlights *</label>
            <textarea
              {...register('highlights', { required: true })}
              rows={8}
              className="input resize-y"
              placeholder={'Add one bullet point per line.\nDesigned and implemented RESTful microservices...\nBuilt Spring Boot apps with Kafka and Redis...'}
            />
          </div>
          <div className="w-48">
            <label className="block text-sm text-gray-400 mb-1.5">Sort Order</label>
            <input {...register('sortOrder')} type="number" className="input" placeholder="0" />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Expertise'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Expertise"
        message="Remove this expertise entry?"
      />
    </div>
  )
}


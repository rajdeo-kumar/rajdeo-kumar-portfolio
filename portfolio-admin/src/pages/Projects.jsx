import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, ExternalLink, Github, Star, FolderKanban } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { projectsApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal, EmptyState } from '../components/ui'

export default function Projects() {
  const { data: projects, loading, refetch } = useApi(projectsApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => { reset({ featured: false, status: 'completed' }); setEditing(null); setShowForm(true) }
  const openEdit = (p) => { setEditing(p); reset(p); setShowForm(true) }

  const onSubmit = async (data) => {
    const payload = { ...data, featured: data.featured === 'true' || data.featured === true }
    try {
      if (editing) { await projectsApi.update(editing.id, payload); toast.success('Project updated!') }
      else { await projectsApi.create(payload); toast.success('Project added!') }
      setShowForm(false); refetch()
    } catch { toast.error('Operation failed') }
  }

  const handleDelete = async () => {
    try { await projectsApi.delete(deleteId); toast.success('Project deleted'); setDeleteId(null); refetch() }
    catch { toast.error('Delete failed') }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{projects?.length ?? 0} project(s)</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Project</button>
      </div>

      {!projects?.length ? (
        <EmptyState icon={FolderKanban} title="No projects yet" description="Showcase your work by adding projects"
          action={<button onClick={openCreate} className="btn-primary">Add First Project</button>} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map(p => (
            <div key={p.id} className="card rounded-none hover:border-white/10 transition-colors group flex flex-col">
              {/* Image */}
              <div className="h-40 bg-dark-300 mb-4 overflow-hidden">
                {p.imageUrl
                  ? <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-gray-600"><FolderKanban size={32} /></div>
                }
              </div>
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <div className="flex gap-1 flex-shrink-0">
                    {p.featured && <span className="badge bg-yellow-500/10 text-yellow-400"><Star size={10} className="mr-1" />Featured</span>}
                    <span className={`badge ${p.status === 'completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                      {p.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2 mb-3">{p.description}</p>
                {p.technologies && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {p.technologies.split(',').slice(0, 4).map(t => (
                      <span key={t} className="badge bg-accent/10 text-accent">{t.trim()}</span>
                    ))}
                  </div>
                )}
              </div>
              {/* Actions */}
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                <div className="flex gap-2">
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><Github size={15}/></a>}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><ExternalLink size={15}/></a>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(p)} className="btn-secondary py-1 px-2.5 text-xs"><Edit2 size={12}/></button>
                  <button onClick={() => setDeleteId(p.id)} className="btn-danger py-1 px-2.5 text-xs"><Trash2 size={12}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Project' : 'Add Project'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Title *</label>
            <input {...register('title', { required: true })} className="input" placeholder="My Awesome Project" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Description</label>
            <textarea {...register('description')} rows={3} className="input resize-none" placeholder="Project description..." />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Technologies (comma separated)</label>
            <input {...register('technologies')} className="input" placeholder="React, Node.js, PostgreSQL" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">GitHub URL</label>
              <input {...register('githubUrl')} className="input" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Live URL</label>
              <input {...register('liveUrl')} className="input" placeholder="https://..." />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Image URL</label>
            <input {...register('imageUrl')} className="input" placeholder="https://..." />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Status</label>
              <select {...register('status')} className="input">
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Start Date</label>
              <input {...register('startDate')} type="date" className="input" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">End Date</label>
              <input {...register('endDate')} type="date" className="input" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Featured</label>
              <select {...register('featured')} className="input">
                <option value={false}>No</option>
                <option value={true}>Yes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Sort Order</label>
              <input {...register('sortOrder')} type="number" className="input" placeholder="0" />
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Add Project'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Project" message="Remove this project from your portfolio?" />
    </div>
  )
}

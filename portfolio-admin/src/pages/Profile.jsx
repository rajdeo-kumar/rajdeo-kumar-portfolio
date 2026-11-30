import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, Github, Linkedin, Globe, Mail, Phone, MapPin, Upload, Download, FileText } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { profileApi } from '../services/api'
import { PageLoader, Modal, ConfirmModal } from '../components/ui'

export default function Profile() {
  const { data: profiles, loading, refetch } = useApi(profileApi.getAll)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [resumeFile, setResumeFile] = useState(null)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const openCreate = () => { reset({}); setEditing(null); setResumeFile(null); setShowForm(true) }
  const openEdit = (p) => { setEditing(p); reset(p); setResumeFile(null); setShowForm(true) }

  const onSubmit = async (data) => {
    try {
      let savedProfile
      if (editing) {
        const updateRes = await profileApi.update(editing.id, data)
        savedProfile = updateRes.data
      } else {
        const createRes = await profileApi.create(data)
        savedProfile = createRes.data
      }

      if (resumeFile) {
        await profileApi.uploadResume(savedProfile.id, resumeFile)
        toast.success(editing ? 'Profile and resume updated!' : 'Profile and resume created!')
      } else {
        toast.success(editing ? 'Profile updated!' : 'Profile created!')
      }

      setShowForm(false)
      refetch()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async () => {
    try {
      await profileApi.delete(deleteId)
      toast.success('Profile deleted')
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
        <p className="text-sm text-gray-400">{profiles?.length ?? 0} profile(s)</p>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={16} /> Add Profile
        </button>
      </div>

      {/* Profile Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {profiles?.map(p => (
          <div key={p.id} className="card hover:border-white/10 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-accent/10 border border-accent/20 overflow-hidden flex-shrink-0">
                {p.profileImage
                  ? <img src={p.profileImage} alt={p.name} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-accent font-bold text-xl">{p.name?.[0]}</div>
                }
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white">{p.name}</h3>
                <p className="text-sm text-accent">{p.title}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{p.bio}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-400">
              {p.email && <span className="flex items-center gap-1"><Mail size={12}/>{p.email}</span>}
              {p.phone && <span className="flex items-center gap-1"><Phone size={12}/>{p.phone}</span>}
              {p.location && <span className="flex items-center gap-1"><MapPin size={12}/>{p.location}</span>}
              {p.yearsOfExperience && <span>🏆 {p.yearsOfExperience} yrs exp</span>}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-3">
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><Github size={16}/></a>}
                {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><Linkedin size={16}/></a>}
                {p.websiteUrl && <a href={p.websiteUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><Globe size={16}/></a>}
                {p.resumeUrl && <a href={p.resumeUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white"><Download size={16}/></a>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(p)} className="btn-secondary py-1.5 px-3"><Edit2 size={14}/></button>
                <button onClick={() => setDeleteId(p.id)} className="btn-danger py-1.5 px-3"><Trash2 size={14}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Profile' : 'Add Profile'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
              <input {...register('name', { required: true })} className="input" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Title / Role *</label>
              <input {...register('title', { required: true })} className="input" placeholder="Full Stack Developer" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Bio</label>
            <textarea {...register('bio')} rows={3} className="input resize-none" placeholder="Write about yourself..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input {...register('email')} type="email" className="input" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Phone</label>
              <input {...register('phone')} className="input" placeholder="+91 9999999999" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Location</label>
              <input {...register('location')} className="input" placeholder="Mumbai, India" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Years of Experience</label>
              <input {...register('yearsOfExperience')} type="number" className="input" placeholder="5" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">GitHub URL</label>
              <input {...register('githubUrl')} className="input" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">LinkedIn URL</label>
              <input {...register('linkedinUrl')} className="input" placeholder="https://linkedin.com/in/..." />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Twitter URL</label>
              <input {...register('twitterUrl')} className="input" placeholder="https://twitter.com/..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Website URL</label>
              <input {...register('websiteUrl')} className="input" placeholder="https://yoursite.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Profile Image URL</label>
            <input {...register('profileImage')} className="input" placeholder="https://..." />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Upload Resume (PDF, DOC, DOCX)</label>
            <div className="border border-white/10 rounded-lg p-3 bg-dark-300">
              <label className="btn-secondary cursor-pointer inline-flex">
                <Upload size={14} />
                Choose Resume
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
                />
              </label>
              <div className="mt-2 text-xs text-gray-400">
                {resumeFile ? (
                  <span className="flex items-center gap-1.5"><FileText size={12} />{resumeFile.name}</span>
                ) : editing?.resumeUrl ? (
                  <a href={editing.resumeUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline inline-flex items-center gap-1.5">
                    <Download size={12} /> Current resume
                  </a>
                ) : (
                  <span>No resume uploaded</span>
                )}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Availability Status</label>
            <select {...register('availabilityStatus')} className="input">
              <option value="">Select status</option>
              <option value="Available">Available</option>
              <option value="Open to opportunities">Open to opportunities</option>
              <option value="Not available">Not available</option>
            </select>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Profile"
        message="Are you sure you want to delete this profile? This action cannot be undone."
      />
    </div>
  )
}

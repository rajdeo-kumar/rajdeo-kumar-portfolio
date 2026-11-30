import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { authApi, locationApi } from '../services/api'
import { getAuthSession, setAuthSession } from '../services/auth'
import { PageLoader } from '../components/ui'

export default function MyAccount() {
  const authUser = getAuthSession()?.user
  const [loading, setLoading] = useState(true)
  const [countries, setCountries] = useState([])
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [loadingStates, setLoadingStates] = useState(false)
  const [loadingCities, setLoadingCities] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm()
  const selectedCountry = watch('countryId')
  const selectedState = watch('stateId')

  useEffect(() => {
    const load = async () => {
      if (!authUser?.id) {
        toast.error('Session not found. Please login again.')
        setLoading(false)
        return
      }
      try {
        const [countriesRes, userRes] = await Promise.all([
          locationApi.getCountries(),
          authApi.getAdminUser(authUser.id),
        ])
        const user = userRes.data.user
        setCountries(countriesRes.data || [])
        setValue('name', user.name || '')
        setValue('email', user.email || '')
        setValue('mobileNo', user.mobileNo || '')
        setValue('countryId', user.countryId ? String(user.countryId) : '')
        setValue('stateId', user.stateId ? String(user.stateId) : '')
        setValue('cityId', user.cityId ? String(user.cityId) : '')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load account details')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [authUser?.id, setValue])

  useEffect(() => {
    if (!selectedCountry) {
      setStates([])
      setCities([])
      setValue('stateId', '')
      setValue('cityId', '')
      return
    }
    setLoadingStates(true)
    locationApi.getStates(selectedCountry)
      .then(res => setStates(res.data || []))
      .catch(() => toast.error('Failed to load states'))
      .finally(() => setLoadingStates(false))
  }, [selectedCountry, setValue])

  useEffect(() => {
    if (!selectedState) {
      setCities([])
      setValue('cityId', '')
      return
    }
    setLoadingCities(true)
    locationApi.getCities(selectedState)
      .then(res => setCities(res.data || []))
      .catch(() => toast.error('Failed to load cities'))
      .finally(() => setLoadingCities(false))
  }, [selectedState, setValue])

  const onSubmit = async (data) => {
    if (!authUser?.id) {
      toast.error('Session not found. Please login again.')
      return
    }
    try {
      const res = await authApi.updateAdminUser(authUser.id, {
        name: data.name.trim(),
        email: data.email.trim(),
        mobileNo: data.mobileNo.trim(),
        countryId: Number(data.countryId),
        stateId: Number(data.stateId),
        cityId: Number(data.cityId),
      })
      setAuthSession(res.data.user)
      toast.success('My account updated successfully')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update account')
    }
  }

  if (loading) return <PageLoader />

  return (
    <div className="max-w-3xl">
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-1">My Account</h2>
        <p className="text-sm text-gray-400 mb-6">Update your admin profile and location details.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
              <input
                {...register('name', { required: 'Name is required' })}
                className="input"
                placeholder="Admin Name"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email *</label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
                })}
                className="input"
                placeholder="admin@example.com"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Mobile Number *</label>
            <input
              {...register('mobileNo', {
                required: 'Mobile number is required',
                pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit mobile number' },
              })}
              className="input"
              placeholder="9876543210"
              maxLength={10}
            />
            {errors.mobileNo && <p className="text-red-400 text-xs mt-1">{errors.mobileNo.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Country *</label>
              <select {...register('countryId', { required: 'Country is required' })} className="input">
                <option value="">Select country</option>
                {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.countryId && <p className="text-red-400 text-xs mt-1">{errors.countryId.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">State *</label>
              <select
                {...register('stateId', { required: 'State is required' })}
                className="input"
                disabled={!selectedCountry || loadingStates}
              >
                <option value="">{loadingStates ? 'Loading...' : 'Select state'}</option>
                {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              {errors.stateId && <p className="text-red-400 text-xs mt-1">{errors.stateId.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">City *</label>
              <select
                {...register('cityId', { required: 'City is required' })}
                className="input"
                disabled={!selectedState || loadingCities}
              >
                <option value="">{loadingCities ? 'Loading...' : 'Select city'}</option>
                {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.cityId && <p className="text-red-400 text-xs mt-1">{errors.cityId.message}</p>}
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

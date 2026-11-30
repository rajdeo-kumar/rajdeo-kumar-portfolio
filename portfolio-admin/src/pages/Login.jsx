import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Eye, EyeOff, ShieldCheck, Smartphone, Mail } from 'lucide-react'
import { authApi, locationApi } from '../services/api'
import { isAuthenticated, setAuthSession } from '../services/auth'

/* ─────────────────────────────────────────────────
   Small reusable field wrapper
───────────────────────────────────────────────── */
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

function PasswordInput({ registration, placeholder = '••••••', error }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input
        {...registration}
        type={show ? 'text' : 'password'}
        className="input pr-10"
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
        tabIndex={-1}
      >
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  )
}

/* ─────────────────────────────────────────────────
   TAB: Email + Password Login
───────────────────────────────────────────────── */
function EmailLoginForm({ onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    try {
      const res = await authApi.loginEmail({ email: data.email.trim(), password: data.password })
      onSuccess(res.data.user)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Field label="Email Address *" error={errors.email?.message}>
        <input
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
          })}
          className="input"
          placeholder="admin@example.com"
        />
      </Field>

      <Field label="Password *" error={errors.password?.message}>
        <PasswordInput
          registration={register('password', { required: 'Password is required' })}
          placeholder="••••••"
        />
      </Field>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center py-2.5">
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}

/* ─────────────────────────────────────────────────
   TAB: Mobile + OTP Login
───────────────────────────────────────────────── */
function OtpLoginForm({ onSuccess }) {
  const [step, setStep] = useState('send')
  const [mobileNo, setMobileNo] = useState('')
  const [devOtp, setDevOtp] = useState('')
  const [sending, setSending] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [otp, setOtp] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm()

  const handleSend = async (data) => {
    setSending(true)
    try {
      const res = await authApi.sendOtp({ mobileNo: data.mobileNo.trim() })
      setMobileNo(data.mobileNo.trim())
      setDevOtp(res.data.devOtp || '')
      toast.success('OTP sent to your mobile number')
      setStep('verify')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send OTP')
    } finally {
      setSending(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) { toast.error('Enter the 6-digit OTP'); return }
    setVerifying(true)
    try {
      const res = await authApi.verifyOtp({ mobileNo, otp })
      onSuccess(res.data.user)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP')
    } finally {
      setVerifying(false)
    }
  }

  if (step === 'verify') {
    return (
      <div className="space-y-4">
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 text-sm text-gray-300">
          OTP sent to <span className="text-white font-medium">{mobileNo}</span>
          {devOtp && (
            <span className="ml-2 text-xs bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded">
              Dev OTP: {devOtp}
            </span>
          )}
        </div>
        <form onSubmit={handleVerify} className="space-y-4">
          <Field label="Enter 6-digit OTP *">
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
              className="input tracking-[0.4em] text-center text-lg font-bold"
              placeholder="000000"
            />
          </Field>
          <button type="submit" disabled={verifying} className="btn-primary w-full justify-center py-2.5">
            {verifying ? 'Verifying...' : 'Verify OTP & Login'}
          </button>
          <button
            type="button"
            onClick={() => { setStep('send'); setOtp(''); setDevOtp('') }}
            className="w-full text-center text-xs text-gray-400 hover:text-accent transition-colors"
          >
            Change mobile number
          </button>
        </form>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(handleSend)} className="space-y-4">
      <Field label="Mobile Number *" error={errors.mobileNo?.message}>
        <input
          {...register('mobileNo', {
            required: 'Mobile number is required',
            pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit mobile number' },
          })}
          className="input"
          placeholder="9876543210"
          maxLength={10}
        />
      </Field>
      <button type="submit" disabled={sending} className="btn-primary w-full justify-center py-2.5">
        {sending ? 'Sending OTP...' : 'Send OTP'}
      </button>
    </form>
  )
}

/* ─────────────────────────────────────────────────
   TAB: Signup
───────────────────────────────────────────────── */
function SignupForm({ onSignupSuccess }) {
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm()
  const [countries, setCountries] = useState([])
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [loadingStates, setLoadingStates] = useState(false)
  const [loadingCities, setLoadingCities] = useState(false)
  const selectedCountry = watch('countryId')
  const selectedState = watch('stateId')

  useEffect(() => {
    locationApi.getCountries()
      .then(res => setCountries(res.data))
      .catch(() => toast.error('Failed to load countries'))
  }, [])

  useEffect(() => {
    if (!selectedCountry) { setStates([]); setCities([]); setValue('stateId', ''); setValue('cityId', ''); return }
    setLoadingStates(true)
    locationApi.getStates(selectedCountry)
      .then(res => setStates(res.data))
      .catch(() => toast.error('Failed to load states'))
      .finally(() => setLoadingStates(false))
  }, [selectedCountry, setValue])

  useEffect(() => {
    if (!selectedState) { setCities([]); setValue('cityId', ''); return }
    setLoadingCities(true)
    locationApi.getCities(selectedState)
      .then(res => setCities(res.data))
      .catch(() => toast.error('Failed to load cities'))
      .finally(() => setLoadingCities(false))
  }, [selectedState, setValue])

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match'); return
    }
    try {
      await authApi.signup({
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
        confirmPassword: data.confirmPassword,
        mobileNo: data.mobileNo.trim(),
        countryId: Number(data.countryId),
        stateId: Number(data.stateId),
        cityId: Number(data.cityId),
      })
      toast.success('Account created! Please login.')
      onSignupSuccess()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Field label="Full Name *" error={errors.name?.message}>
        <input
          {...register('name', { required: 'Name is required' })}
          className="input"
          placeholder="Admin Name"
        />
      </Field>

      <Field label="Email Address *" error={errors.email?.message}>
        <input
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
          })}
          className="input"
          placeholder="admin@example.com"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Password *" error={errors.password?.message}>
          <PasswordInput
            registration={register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Min 6 characters' },
            })}
          />
        </Field>
        <Field label="Confirm Password *" error={errors.confirmPassword?.message}>
          <PasswordInput
            registration={register('confirmPassword', { required: 'Confirm your password' })}
          />
        </Field>
      </div>

      <Field label="Mobile Number *" error={errors.mobileNo?.message}>
        <input
          {...register('mobileNo', {
            required: 'Mobile number is required',
            pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit mobile number' },
          })}
          className="input"
          placeholder="9876543210"
          maxLength={10}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Country *" error={errors.countryId?.message}>
          <select
            {...register('countryId', { required: 'Country is required' })}
            className="input"
          >
            <option value="">Select country</option>
            {countries.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Field>
        <Field label="State / Location *" error={errors.stateId?.message}>
          <select
            {...register('stateId', { required: 'State is required' })}
            className="input"
            disabled={!selectedCountry || loadingStates}
          >
            <option value="">{loadingStates ? 'Loading...' : 'Select state'}</option>
            {states.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="City *" error={errors.cityId?.message}>
        <select
          {...register('cityId', { required: 'City is required' })}
          className="input"
          disabled={!selectedState || loadingCities}
        >
          <option value="">{loadingCities ? 'Loading...' : 'Select city'}</option>
          {cities.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </Field>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center py-2.5">
        {isSubmitting ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  )
}

/* ─────────────────────────────────────────────────
   Root Login Page
───────────────────────────────────────────────── */
export default function Login({ initialMode = 'login' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [tab, setTab] = useState(initialMode === 'signup' ? 'signup' : 'login-email')

  const redirectTo = useMemo(() => {
    const from = location.state?.from
    return from && from !== '/login' && from !== '/signup' ? from : '/'
  }, [location.state])

  if (isAuthenticated()) return <Navigate to="/" replace />

  const handleLoginSuccess = (user) => {
    setAuthSession(user)
    toast.success(`Welcome back, ${user.name}!`)
    navigate(redirectTo, { replace: true })
  }

  const tabs = [
    { id: 'login-email', icon: Mail,       label: 'Email Login' },
    { id: 'login-otp',   icon: Smartphone, label: 'Mobile OTP' },
    { id: 'signup',      icon: ShieldCheck, label: 'Sign Up' },
  ]

  return (
    <div className="min-h-screen bg-dark-300 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 card overflow-hidden p-0 shadow-2xl">

        {/* Left panel */}
        <div className="hidden lg:flex lg:col-span-2 flex-col justify-between bg-gradient-to-br from-accent/20 via-purple-600/10 to-dark-200 p-10 border-r border-white/5">
          <div>
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg shadow-accent/30">
              P
            </div>
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">
              Portfolio<br />Admin Panel
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Manage your profile, projects, skills, experience, resume and contact messages from one place.
            </p>
          </div>
          <div className="space-y-3">
            {[
              { icon: Mail,       text: 'Login with Email & Password' },
              { icon: Smartphone, text: 'Login with Mobile OTP' },
              { icon: ShieldCheck, text: 'Secure account registration' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-xs text-gray-400">
                <Icon size={13} className="text-accent flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="lg:col-span-3 p-6 sm:p-8">

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center text-white font-bold">P</div>
            <span className="font-bold text-white">Portfolio Admin</span>
          </div>

          {/* Tab switcher */}
          <div className="grid grid-cols-3 bg-dark-300 border border-white/10 rounded-xl p-1 mb-7">
            {tabs.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-1 text-xs rounded-lg transition-all duration-200 ${
                  tab === id
                    ? 'bg-accent text-white shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden text-[10px] text-center leading-tight">{label}</span>
              </button>
            ))}
          </div>

          {/* Tab headings */}
          <div className="mb-6">
            {tab === 'login-email' && (
              <>
                <h1 className="text-xl font-bold text-white">Welcome Back</h1>
                <p className="text-sm text-gray-400 mt-0.5">Login with your email and password</p>
              </>
            )}
            {tab === 'login-otp' && (
              <>
                <h1 className="text-xl font-bold text-white">OTP Login</h1>
                <p className="text-sm text-gray-400 mt-0.5">Login using your registered mobile number</p>
              </>
            )}
            {tab === 'signup' && (
              <>
                <h1 className="text-xl font-bold text-white">Create Admin Account</h1>
                <p className="text-sm text-gray-400 mt-0.5">Fill in your details to get started</p>
              </>
            )}
          </div>

          {/* Forms */}
          {tab === 'login-email' && <EmailLoginForm onSuccess={handleLoginSuccess} />}
          {tab === 'login-otp'   && <OtpLoginForm   onSuccess={handleLoginSuccess} />}
          {tab === 'signup'      && <SignupForm      onSignupSuccess={() => setTab('login-email')} />}

        </div>
      </div>
    </div>
  )
}
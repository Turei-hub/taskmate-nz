import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Footer from '../components/layout/Footer'
import Badge from '../components/ui/Badge'
import { MapPin } from 'lucide-react'

export default function Profile() {
  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('users').select('*').eq('id', id).single().then(({ data }) => {
      setProfile(data)
      setLoading(false)
    })
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>
  if (!profile) return <div className="min-h-screen flex items-center justify-center text-slate-500">Profile not found.</div>

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-surface border border-border rounded-xl p-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mb-4 text-2xl">
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              profile.full_name?.[0]?.toUpperCase() || '?'
            )}
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">{profile.full_name}</h1>
          {profile.city && (
            <p className="text-slate-500 text-sm flex items-center gap-1 mb-3">
              <MapPin size={13} /> {profile.city}
            </p>
          )}
          <div className="flex gap-2 mb-4">
            {profile.is_tasker && <Badge variant="gold">Tasker</Badge>}
            {profile.is_verified && <Badge variant="green">Verified</Badge>}
          </div>
          {profile.bio && <p className="text-slate-400 text-sm max-w-md">{profile.bio}</p>}
        </div>
      </div>
      <Footer />
    </div>
  )
}

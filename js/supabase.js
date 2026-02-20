// js/supabase.js
// This file avoids an ESM import so pages opened via file:// don't fail.
// It expects the UMD bundle (window.supabase) to be available via a
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js/dist/umd/supabase.js"></script>

// Supabase credentials — updated from user input
const SUPABASE_URL = 'https://bzwmmslsmffywgzkujhy.supabase.co'
const SUPABASE_KEY = 'sb_publishable_3ceJnstIbKpNWD5YNrK3yw_qbB6muz7'

export const supabase = (function() {
	if (window && window.supabase && typeof window.supabase.createClient === 'function') {
		return window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
	}
	console.warn('Supabase UMD bundle not loaded; include the UMD script or serve via HTTP.')
	return null
})()

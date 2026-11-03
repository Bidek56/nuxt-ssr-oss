// Reject bare /api/profile URLs before the SPA fallback (which triggers Vue Router warnings).
export default defineEventHandler((event) => {
   const path = getRequestURL(event).pathname
   if (path === '/api/profile' || path === '/api/profile/') {
      throw createError({
         statusCode: 400,
         statusMessage: 'Missing job id. Use GET /api/profile/:jobId.',
      })
   }
})

-- Replace the permissive INSERT policy with one that re-validates input
-- (this also satisfies the linter — no more bare `WITH CHECK (true)`)
DROP POLICY IF EXISTS "anyone can submit a contact message" ON public.contact_messages;
CREATE POLICY "anyone can submit a contact message"
  ON public.contact_messages FOR INSERT
  WITH CHECK (
    char_length(name)    BETWEEN 1 AND 100
    AND char_length(email)   BETWEEN 3 AND 255
    AND char_length(message) BETWEEN 1 AND 2000
  );

-- These functions are only meant to be called from RLS / triggers,
-- never directly via PostgREST. Lock them down.
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_updated_at()                FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user()               FROM PUBLIC, anon, authenticated;
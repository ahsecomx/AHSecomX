update public.team_members
set bio = null,
    updated_at = now()
where btrim(bio) = 'Leadership team member at AHSecomX. Biography and professional background will be updated with verified information.';

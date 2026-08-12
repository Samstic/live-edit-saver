CREATE TABLE public.love_page (
  id text PRIMARY KEY,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  floating_items jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.love_page TO service_role;

ALTER TABLE public.love_page ENABLE ROW LEVEL SECURITY;

INSERT INTO public.love_page (id) VALUES ('main');
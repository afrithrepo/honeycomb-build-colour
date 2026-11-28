CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  enquiry_type text NOT NULL CHECK (enquiry_type IN ('construction','paints')),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  mobile text NOT NULL CHECK (char_length(mobile) BETWEEN 7 AND 20),
  email text CHECK (email IS NULL OR char_length(email) <= 255),
  message text NOT NULL CHECK (char_length(message) BETWEEN 5 AND 1000),
  project_type text CHECK (project_type IS NULL OR char_length(project_type) <= 100),
  project_location text CHECK (project_location IS NULL OR char_length(project_location) <= 150),
  product_category text CHECK (product_category IS NULL OR char_length(product_category) <= 100),
  quantity text CHECK (quantity IS NULL OR char_length(quantity) <= 150)
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an enquiry" ON public.enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
import {Service} from '@angular/core';
import {createClient} from '@supabase/supabase-js';
import {APP_SUPABASE_URL, APP_SUPABASE_KEY} from '../../../.env';

@Service()
export class Supabase {
  supabaseUrl = APP_SUPABASE_URL;
  supabaseKey = APP_SUPABASE_KEY;
  supabase = createClient(this.supabaseUrl, this.supabaseKey)
}

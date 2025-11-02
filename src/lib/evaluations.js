import { supabase } from './supabase';

/**
 * Create a new evaluation record
 */
export const createEvaluation = async (evaluationData) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('evaluations')
      .insert({
        user_id: user.id,
        ...evaluationData,
      })
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get all evaluations for the current user
 */
export const getUserEvaluations = async (filters = {}) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    let query = supabase
      .from('evaluations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Apply filters
    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    if (filters.limit) {
      query = query.limit(filters.limit);
    }

    const { data, error } = await query;

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get a single evaluation by ID
 */
export const getEvaluationById = async (evaluationId) => {
  try {
    const { data, error } = await supabase
      .from('evaluations')
      .select('*')
      .eq('id', evaluationId)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Update an evaluation
 */
export const updateEvaluation = async (evaluationId, updates) => {
  try {
    const { data, error } = await supabase
      .from('evaluations')
      .update(updates)
      .eq('id', evaluationId)
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Delete an evaluation
 */
export const deleteEvaluation = async (evaluationId) => {
  try {
    const { error } = await supabase
      .from('evaluations')
      .delete()
      .eq('id', evaluationId);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error };
  }
};

/**
 * Get evaluation statistics for the current user
 */
export const getUserEvaluationStats = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('user_evaluation_stats')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
      throw error;
    }

    return { 
      data: data || {
        total_evaluations: 0,
        completed_evaluations: 0,
        failed_evaluations: 0,
        average_score: null,
        avg_processing_time: null
      }, 
      error: null 
    };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Add a comment to an evaluation
 */
export const addEvaluationComment = async (evaluationId, comment) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('evaluation_comments')
      .insert({
        evaluation_id: evaluationId,
        user_id: user.id,
        comment,
      })
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get comments for an evaluation
 */
export const getEvaluationComments = async (evaluationId) => {
  try {
    const { data, error } = await supabase
      .from('evaluation_comments')
      .select(`
        *,
        profiles:user_id (
          first_name,
          last_name,
          avatar_url
        )
      `)
      .eq('evaluation_id', evaluationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Subscribe to evaluation updates (real-time)
 */
export const subscribeToEvaluationUpdates = (evaluationId, callback) => {
  const subscription = supabase
    .channel(`evaluation:${evaluationId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'evaluations',
        filter: `id=eq.${evaluationId}`,
      },
      (payload) => {
        callback(payload.new);
      }
    )
    .subscribe();

  return subscription;
};

/**
 * Unsubscribe from evaluation updates
 */
export const unsubscribeFromEvaluationUpdates = (subscription) => {
  if (subscription) {
    supabase.removeChannel(subscription);
  }
};

/**
 * Get recent evaluations (all users - for admin/organization view)
 */
export const getRecentEvaluations = async (limit = 10, organizationId = null) => {
  try {
    let query = supabase
      .from('evaluations')
      .select(`
        *,
        profiles:user_id (
          first_name,
          last_name,
          email,
          role
        )
      `)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (organizationId) {
      query = query.eq('organization_id', organizationId);
    }

    const { data, error } = await query;

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

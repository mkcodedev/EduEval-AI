import { supabase } from './supabase';

/**
 * Upload a file to Supabase Storage
 * @param {File} file - The file to upload
 * @param {string} bucket - The storage bucket name (default: 'exam-pdfs')
 * @param {string} folder - Optional folder path
 * @returns {Promise<{data, error}>}
 */
export const uploadFile = async (file, bucket = 'exam-pdfs', folder = '') => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    // Create file path: userId/folder/filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = folder 
      ? `${user.id}/${folder}/${fileName}`
      : `${user.id}/${fileName}`;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) throw error;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return { 
      data: {
        ...data,
        publicUrl,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type
      }, 
      error: null 
    };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Download a file from Supabase Storage
 * @param {string} filePath - The path to the file in storage
 * @param {string} bucket - The storage bucket name
 * @returns {Promise<{data, error}>}
 */
export const downloadFile = async (filePath, bucket = 'exam-pdfs') => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .download(filePath);

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Delete a file from Supabase Storage
 * @param {string} filePath - The path to the file in storage
 * @param {string} bucket - The storage bucket name
 * @returns {Promise<{error}>}
 */
export const deleteFile = async (filePath, bucket = 'exam-pdfs') => {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) throw error;

    return { error: null };
  } catch (error) {
    return { error };
  }
};

/**
 * List files in a folder
 * @param {string} folder - The folder path (default: user's folder)
 * @param {string} bucket - The storage bucket name
 * @returns {Promise<{data, error}>}
 */
export const listFiles = async (folder = null, bucket = 'exam-pdfs') => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const path = folder || user.id;

    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get signed URL for private file access
 * @param {string} filePath - The path to the file in storage
 * @param {number} expiresIn - Expiry time in seconds (default: 3600 = 1 hour)
 * @param {string} bucket - The storage bucket name
 * @returns {Promise<{data, error}>}
 */
export const getSignedUrl = async (filePath, expiresIn = 3600, bucket = 'exam-pdfs') => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(filePath, expiresIn);

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get public URL for a file (only works if bucket is public)
 * @param {string} filePath - The path to the file in storage
 * @param {string} bucket - The storage bucket name
 * @returns {string}
 */
export const getPublicUrl = (filePath, bucket = 'exam-pdfs') => {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return data.publicUrl;
};

/**
 * Upload multiple files
 * @param {File[]} files - Array of files to upload
 * @param {string} bucket - The storage bucket name
 * @param {string} folder - Optional folder path
 * @returns {Promise<{data, error}>}
 */
export const uploadMultipleFiles = async (files, bucket = 'exam-pdfs', folder = '') => {
  try {
    const uploadPromises = files.map(file => uploadFile(file, bucket, folder));
    const results = await Promise.all(uploadPromises);

    const errors = results.filter(r => r.error).map(r => r.error);
    const successData = results.filter(r => r.data).map(r => r.data);

    return {
      data: successData,
      error: errors.length > 0 ? errors : null,
      summary: {
        total: files.length,
        successful: successData.length,
        failed: errors.length
      }
    };
  } catch (error) {
    return { data: null, error, summary: null };
  }
};

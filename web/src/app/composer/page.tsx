"use client";
import { useEffect, useState } from 'react';
import { createPost, getMe } from '../../lib/api';
import { useForm } from 'react-hook-form';

type FormValues = {
  platform: 'FACEBOOK' | 'TWITTER' | 'LINKEDIN';
  scheduledFor: string;
  contentText: string;
  imageUrl?: string;
};

export default function ComposerPage() {
  const { register, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      platform: 'FACEBOOK',
      scheduledFor: new Date().toISOString().slice(0, 16),
    },
  });
  const [me, setMe] = useState<any>(null);

  useEffect(() => {
    getMe().then(setMe);
  }, []);

  async function onSubmit(values: FormValues) {
    if (!me) return;
    await createPost({
      userId: me.id,
      platform: values.platform,
      scheduledFor: new Date(values.scheduledFor).toISOString(),
      contentText: values.contentText,
      imageUrl: values.imageUrl || null,
    });
    window.location.href = '/calendar';
  }

  const previewText = watch('contentText');
  const previewImage = watch('imageUrl');

  return (
    <main className="p-6 max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-semibold">Create Post</h2>
      {!me ? (
        <p>Please login on the home page.</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Platform</label>
            <select className="border rounded px-2 py-1" {...register('platform')}>
              <option value="FACEBOOK">Facebook</option>
              <option value="TWITTER">Twitter/X</option>
              <option value="LINKEDIN">LinkedIn</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Schedule</label>
            <input type="datetime-local" className="border rounded px-2 py-1" {...register('scheduledFor')} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Text</label>
            <textarea className="w-full border rounded p-2" rows={5} {...register('contentText')} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL (optional)</label>
            <input type="url" className="w-full border rounded p-2" {...register('imageUrl')} />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Schedule Post</button>
        </form>
      )}

      <section>
        <h3 className="text-lg font-semibold mb-2">Preview</h3>
        <div className="border rounded p-4 space-y-3">
          <p>{previewText || 'Your post preview will appear here.'}</p>
          {previewImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewImage} alt="Preview" className="max-h-64 rounded" />
          ) : null}
        </div>
      </section>
    </main>
  );
}

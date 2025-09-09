const express = require('express');
const { PrismaClient } = require('../../generated/prisma');
const prisma = new PrismaClient();

const router = express.Router();

// Create scheduled post
router.post('/posts', async (req, res) => {
  try {
    const { userId, platform, scheduledFor, contentText, imageUrl } = req.body;
    if (!userId || !platform || !scheduledFor || !contentText) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const post = await prisma.scheduledPost.create({
      data: {
        userId,
        platform,
        scheduledFor: new Date(scheduledFor),
        contentText,
        imageUrl: imageUrl || null,
      },
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create scheduled post' });
  }
});

// List scheduled posts by user
router.get('/posts', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId required' });
    const posts = await prisma.scheduledPost.findMany({
      where: { userId },
      orderBy: { scheduledFor: 'asc' },
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to list posts' });
  }
});

// Update scheduled post
router.put('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { scheduledFor, contentText, imageUrl, platform, status } = req.body;
    const post = await prisma.scheduledPost.update({
      where: { id },
      data: {
        scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
        contentText: contentText ?? undefined,
        imageUrl: imageUrl ?? undefined,
        platform: platform ?? undefined,
        status: status ?? undefined,
      },
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update post' });
  }
});

// Delete scheduled post
router.delete('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.scheduledPost.delete({ where: { id } });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete post' });
  }
});

module.exports = router;

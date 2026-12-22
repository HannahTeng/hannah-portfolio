/** @type {import('next').NextConfig} */
const nextConfig = {
  // The partnerships portfolio is one static page, public/work/index.html.
  // It opens at work.hannahteng.com and at hannahteng.com/work.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: [{ type: 'host', value: 'work.hannahteng.com' }], destination: '/work/index.html' },
        { source: '/work', destination: '/work/index.html' },
      ],
    }
  },
}
module.exports = nextConfig

'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Toggle } from '@/components/ui/toggle';

// 模拟项目数据
const mockProjects = [
  {
    id: 1,
    title: '校园活动管理系统',
    description: '基于React和Node.js的校园活动管理平台，支持活动发布、报名和管理',
    tags: ['React', 'Node.js', 'MongoDB'],
    author: '张三',
    avatar: '/placeholder-avatar.jpg',
    likes: 42,
    teamSize: 3,
    date: '2024-10-20',
  },
  {
    id: 2,
    title: 'AI学习助手',
    description: '利用OpenAI API开发的智能学习助手，帮助学生解答问题和总结知识点',
    tags: ['Python', 'FastAPI', 'AI'],
    author: '李四',
    avatar: '/placeholder-avatar.jpg',
    likes: 88,
    teamSize: 2,
    date: '2024-10-19',
  },
  {
    id: 3,
    title: '校园二手交易平台',
    description: '移动端校园二手物品交易平台，支持图片上传、聊天和定位功能',
    tags: ['Flutter', 'Firebase', 'Dart'],
    author: '王五',
    avatar: '/placeholder-avatar.jpg',
    likes: 65,
    teamSize: 4,
    date: '2024-10-18',
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(true);

  // 切换暗黑模式
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 导航栏 */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-background">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold">SC</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Student Collab</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <Link href="/projects" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
              项目广场
            </Link>
            <Link href="/teams" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
              我的团队
            </Link>
            <Link href="/profile" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
              个人主页
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleDarkMode} 
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link href="/login">
              <Button>登录 / 注册</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 英雄区 */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 dark:from-primary/20 dark:to-accent/20 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              连接创意，<br />共创未来
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              在Student Collab，找到志同道合的伙伴，一起实现项目想法，提升技能
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/projects">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  浏览项目
                </Button>
              </Link>
              <Link href="/create-project">
                <Button size="lg" className="bg-white dark:bg-gray-800 text-primary dark:text-white">
                  发布项目
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 搜索区 */}
        <section className="py-8 bg-white dark:bg-dark-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="搜索项目、技术栈或团队..."
                  className="pl-10 py-6 text-lg border-gray-300 dark:border-gray-700 rounded-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {['全部', '前端', '后端', '移动端', 'AI', '设计'].map((category) => (
                  <Toggle key={category} className="px-4 py-2">
                    {category}
                  </Toggle>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 热门项目 */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">热门项目</h3>
              <Link href="/projects" className="text-primary hover:underline">
                查看全部
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProjects.map((project) => (
                <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-dark-card">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                          {project.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.author}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{project.date}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="rounded-full">
                        ❤️ {project.likes}
                      </Button>
                    </div>
                    
                    <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        团队需求: {project.teamSize}人
                      </span>
                      <Link href={`/project/${project.id}`}>
                        <Button size="sm">查看详情</Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 功能介绍 */}
        <section className="py-16 bg-white dark:bg-dark-background">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white">为什么选择 Student Collab</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 text-center">
                <div className="h-16 w-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">用户系统</h4>
                <p className="text-gray-600 dark:text-gray-400">使用学校邮箱注册，建立个人技能档案，展示你的专业能力</p>
              </div>
              
              <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 text-center">
                <div className="h-16 w-16 bg-secondary/10 dark:bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">项目广场</h4>
                <p className="text-gray-600 dark:text-gray-400">浏览、搜索和筛选各类项目，找到感兴趣的团队加入</p>
              </div>
              
              <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 text-center">
                <div className="h-16 w-16 bg-accent/10 dark:bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">实时交流</h4>
                <p className="text-gray-600 dark:text-gray-400">团队专属讨论区，支持实时消息，高效协作沟通</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-100 dark:bg-gray-900 py-8 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-white font-bold">SC</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400">© 2024 Student Collab</p>
              </div>
            </div>
            <div className="flex gap-6">
              <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">关于我们</Link>
              <Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">隐私政策</Link>
              <Link href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">使用条款</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
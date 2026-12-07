
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import {
  TrendingUp,
  Users,
  Eye,
  MessageCircle,
  Heart,
  DollarSign,
  Target,
  Hash,
  PenSquare,
  Calculator,
  Calendar,
  Sparkles,
} from "lucide-react";

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const platformPostsData = {
  labels: ["Facebook", "Instagram", "Twitter", "LinkedIn", "TikTok"],
  datasets: [
    {
      label: "Gönderiler",
      data: [15, 22, 18, 8, 12],
      backgroundColor: ["#1877f2", "#e4405f", "#1da1f2", "#0077b5", "#000000"],
    },
  ],
};

const engagementData = {
  labels: ["Beğeniler", "Yorumlar", "Paylaşımlar", "Kaydetmeler"],
  datasets: [
    {
      label: "Etkileşim",
      data: [15420, 3280, 1950, 870],
      backgroundColor: ["#ef4444", "#f59e42", "#10b981", "#6366f1"],
    },
  ],
};

const weeklyTrendsData = {
  labels: ["1. Hafta", "2. Hafta", "3. Hafta", "4. Hafta"],
  datasets: [
    {
      label: "Takipçi artışı",
      data: [1250, 1890, 2340, 2890],
      borderColor: "#10b981",
      backgroundColor: "rgba(16,185,129,0.1)",
      tension: 0.4,
      fill: true,
    },
    {
      label: "Gösterimler (bin)",
      data: [245, 289, 334, 398],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.1)",
      tension: 0.4,
      fill: true,
    },
  ],
};

const platformMetrics = [
  { platform: "Facebook", followers: "45.2K", engagement: "3.8%", reach: "120K", color: "#1877f2" },
  { platform: "Instagram", followers: "67.8K", engagement: "5.2%", reach: "89K", color: "#e4405f" },
  { platform: "X (Twitter)", followers: "23.1K", engagement: "2.9%", reach: "67K", color: "#1da1f2" },
  { platform: "LinkedIn", followers: "12.4K", engagement: "4.1%", reach: "34K", color: "#0077b5" },
  { platform: "TikTok", followers: "156.7K", engagement: "8.7%", reach: "234K", color: "#000000" },
];

const quickTools = [
  {
    title: "Hashtag Oluşturucu",
    description: "İçeriğine uygun hashtag fikirleri keşfet.",
    icon: Hash,
  },
  {
    title: "Etkileşim Hesaplayıcı",
    description: "Gönderilerinin etkileşim oranını hesapla.",
    icon: Calculator,
  },
  {
    title: "Gönderi Fikirleri",
    description: "Sosyal medya için yeni içerik fikirleri bul.",
    icon: Sparkles,
  },
  {
    title: "İçerik Takvimi",
    description: "Paylaşımlarını planlı şekilde düzenle.",
    icon: Calendar,
  },
];

export function DashboardSection() {
  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold">Hoş Geldin!</h2>
        <p className="text-muted-foreground mt-1">
          Sosyal medya performansını keşfet ve içeriklerini geliştir.
        </p>
      </div>

      {/* Reklam alanı */}
      <div className="w-full min-h-[100px] border border-dashed rounded-xl flex items-center justify-center bg-card">
        <span className="text-sm text-muted-foreground">Reklam Alanı</span>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Takipçi</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">305.2K</div>
            <p className="text-xs text-green-600">↗ %12,3 büyüme</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Erişim</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">544K</div>
            <p className="text-xs text-green-600">↗ %8,7 büyüme</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Etkileşim Oranı</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8%</div>
            <p className="text-xs text-green-600">↗ %0,3 artış</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Yatırım Getirisi</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2x</div>
            <p className="text-xs text-green-600">↗ %0,4 artış</p>
          </CardContent>
        </Card>
      </div>

      {/* Grafikler */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Platformlara Göre Gönderiler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <Bar data={platformPostsData} options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { display: false } },
                  x: { grid: { display: false } },
                },
              }} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Etkileşim Dağılımı</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <Doughnut data={engagementData} options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "bottom",
                    labels: { boxWidth: 12, padding: 8 },
                  },
                },
              }} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Haftalık Büyüme</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <Line data={weeklyTrendsData} options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "bottom",
                    labels: { boxWidth: 12, padding: 8 },
                  },
                },
                scales: {
                  y: { beginAtZero: true },
                  x: { grid: { display: false } },
                },
              }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform performansı */}
      <Card>
        <CardHeader>
          <CardTitle>Sosyal Medya Platformları</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {platformMetrics.map((platform) => (
              <div key={platform.platform} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: platform.color }} />
                  <span className="font-semibold">{platform.platform}</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Takipçi</span>
                    <span className="font-medium">{platform.followers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Etkileşim</span>
                    <span className="font-medium">{platform.engagement}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Erişim</span>
                    <span className="font-medium">{platform.reach}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Araçlar */}
      <div>
        <h2 className="text-xl font-bold mb-3">Ücretsiz Sosyal Medya Araçları</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickTools.map((tool) => (
            <Card key={tool.title} className="hover:border-primary transition-colors">
              <CardContent className="p-5">
                <tool.icon className="h-7 w-7 mb-3 text-primary" />
                <h3 className="font-semibold">{tool.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {tool.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* En iyi gönderiler ve hızlı işlemler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Öne Çıkan Gönderiler</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { platform: "Instagram", content: "Yeni koleksiyon tanıtımı 🌞", engagement: "2.3K", color: "#e4405f" },
              { platform: "TikTok", content: "Kamera arkası videosu", engagement: "5.7K", color: "#000000" },
              { platform: "Facebook", content: "Müşteri deneyimleri", engagement: "1.8K", color: "#1877f2" },
              { platform: "LinkedIn", content: "Sektör değerlendirmesi", engagement: "892", color: "#0077b5" },
            ].map((post, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: post.color }} />
                  <div>
                    <p className="font-medium text-sm">{post.content}</p>
                    <p className="text-xs text-muted-foreground">{post.platform}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Heart className="h-3 w-3" />
                  {post.engagement}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hızlı İşlemler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border rounded-lg text-center hover:bg-accent transition-colors">
                <MessageCircle className="h-6 w-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Gönderi Oluştur</span>
              </button>
              <button className="p-4 border rounded-lg text-center hover:bg-accent transition-colors">
                <Target className="h-6 w-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Kampanya Planla</span>
              </button>
              <button className="p-4 border rounded-lg text-center hover:bg-accent transition-colors">
                <TrendingUp className="h-6 w-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Analizleri Gör</span>
              </button>
              <button className="p-4 border rounded-lg text-center hover:bg-accent transition-colors">
                <PenSquare className="h-6 w-6 mx-auto mb-2" />
                <span className="text-sm font-medium">İçerik Hazırla</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alt reklam alanı */}
      <div className="w-full min-h-[100px] border border-dashed rounded-xl flex items-center justify-center bg-card">
        <span className="text-sm text-muted-foreground">Reklam Alanı</span>
      </div>
    </div>
  );
}

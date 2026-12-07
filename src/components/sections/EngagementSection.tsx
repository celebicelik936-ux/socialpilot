
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EngagementSection() {
  const [followers, setFollowers] = useState("");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");
  const [saves, setSaves] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  const calculateEngagement = () => {
    const followerCount = Number(followers);
    const totalLikes = Number(likes || 0);
    const totalComments = Number(comments || 0);
    const totalShares = Number(shares || 0);
    const totalSaves = Number(saves || 0);

    if (!followers || followerCount <= 0) {
      setError("Lütfen geçerli bir takipçi sayısı girin.");
      setResult(null);
      return;
    }

    const values = [totalLikes, totalComments, totalShares, totalSaves];

    if (values.some((value) => value < 0 || !Number.isFinite(value))) {
      setError("Etkileşim değerleri negatif olamaz.");
      setResult(null);
      return;
    }

    const totalEngagement = values.reduce((sum, value) => sum + value, 0);
    const rate = (totalEngagement / followerCount) * 100;

    setResult(rate);
    setError("");
  };

  const resetCalculator = () => {
    setFollowers("");
    setLikes("");
    setComments("");
    setShares("");
    setSaves("");
    setResult(null);
    setError("");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-background px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Etkileşim Oranı Hesaplayıcı</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Sosyal medya gönderilerinizin etkileşim oranını ücretsiz hesaplayın.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gönderi İstatistikleri</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Takipçi Sayısı *
            </label>
            <input
              type="number"
              min="1"
              placeholder="Örn: 10000"
              value={followers}
              onChange={(e) => setFollowers(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Beğeni Sayısı
              </label>
              <input
                type="number"
                min="0"
                placeholder="Örn: 500"
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Yorum Sayısı
              </label>
              <input
                type="number"
                min="0"
                placeholder="Örn: 50"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Paylaşım Sayısı
              </label>
              <input
                type="number"
                min="0"
                placeholder="Örn: 25"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Kaydetme Sayısı
              </label>
              <input
                type="number"
                min="0"
                placeholder="Örn: 75"
                value={saves}
                onChange={(e) => setSaves(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {error && (
            <p className="text-sm font-medium text-red-500">{error}</p>
          )}

          <div className="flex flex-wrap gap-3">
            <Button onClick={calculateEngagement}>
              Etkileşim Oranını Hesapla
            </Button>

            <Button variant="outline" onClick={resetCalculator}>
              Temizle
            </Button>
          </div>

          {result !== null && (
            <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-6 text-center">
              <p className="text-sm text-muted-foreground">
                Etkileşim Oranınız
              </p>
              <p className="mt-2 text-4xl font-bold text-blue-600">
                %{result.toFixed(2)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Toplam etkileşim:{" "}
                {Number(likes || 0) +
                  Number(comments || 0) +
                  Number(shares || 0) +
                  Number(saves || 0)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hesaplama Nasıl Yapılır?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Etkileşim oranı; beğeni, yorum, paylaşım ve kaydetme sayılarının
            toplamının takipçi sayısına bölünüp 100 ile çarpılmasıyla hesaplanır.
          </p>
          <div className="mt-4 rounded-lg bg-muted p-4 text-center font-semibold">
            (Toplam Etkileşim ÷ Takipçi Sayısı) × 100
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

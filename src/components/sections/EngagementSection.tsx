
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function EngagementSection() {
  const [followers, setFollowers] = useState("10000");
  const [likes, setLikes] = useState("850");
  const [comments, setComments] = useState("120");
  const [shares, setShares] = useState("45");
  const [saves, setSaves] = useState("85");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const f = Number(followers);
    const total =
      Number(likes) +
      Number(comments) +
      Number(shares) +
      Number(saves);

    if (!Number.isFinite(f) || f <= 0) {
      setResult(null);
      return;
    }

    setResult((total / f) * 100);
  };

  const reset = () => {
    setFollowers("");
    setLikes("");
    setComments("");
    setShares("");
    setSaves("");
    setResult(null);
  };

  const fields = [
    { label: "Takipçi Sayısı", value: followers, setter: setFollowers },
    { label: "Beğeni Sayısı", value: likes, setter: setLikes },
    { label: "Yorum Sayısı", value: comments, setter: setComments },
    { label: "Paylaşım Sayısı", value: shares, setter: setShares },
    { label: "Kaydetme Sayısı", value: saves, setter: setSaves },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Etkileşim Oranı Hesaplayıcı</h2>
        <p className="text-muted-foreground mt-2">
          Sosyal medya gönderilerinizin etkileşim oranını ücretsiz hesaplayın.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hesaplama Bilgileri</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.label} className="space-y-2">
                <label className="text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type="number"
                  min="0"
                  value={field.value}
                  onChange={(e) => {
                    field.setter(e.target.value);
                    setResult(null);
                  }}
                  className="w-full rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={calculate}
              className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90"
            >
              Etkileşim Oranını Hesapla
            </button>

            <button
              onClick={reset}
              className="rounded-lg border px-5 py-2.5 font-medium hover:bg-muted"
            >
              Temizle
            </button>
          </div>

          {result !== null && (
            <div className="rounded-xl border bg-muted/40 p-6 text-center">
              <p className="text-sm text-muted-foreground">
                Etkileşim Oranınız
              </p>
              <p className="mt-2 text-4xl font-bold text-primary">
                {result.toFixed(2)}%
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Bu sonuç, toplam etkileşimin takipçi sayısına bölünmesiyle
                hesaplanmıştır.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Nasıl Hesaplanır?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            Etkileşim Oranı = (Beğeni + Yorum + Paylaşım + Kaydetme)
            / Takipçi Sayısı × 100
          </p>
          <p>
            Örneğin 10.000 takipçisi ve toplam 1.100 etkileşimi olan
            bir hesabın etkileşim oranı %11 olur.
          </p>
          <p>
            Bu, takipçi sayısına dayalı bir hesaplama yöntemidir.
            Platformlara ve kullanılan ölçüm yöntemine göre sonuçlar
            değişebilir.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

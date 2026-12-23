import type { DiaryAuthorId } from "./types";

export type DiaryAuthor = {
  id: DiaryAuthorId;
  /** 表示名 */
  name: string;
  /** Xの @handle（@付き） */
  handle: string;
  /** XプロフィールURL */
  xUrl: string;
  /** public/ 配下のプロフィール画像パス（表示時は publicAsset() で解決） */
  icon: string;
};

/** 稼働記録の記事元Xアカウント（プロフィール画像は public/authors/） */
export const diaryAuthors: Record<DiaryAuthorId, DiaryAuthor> = {
  toraena: {
    id: "toraena",
    name: "えなトラ",
    handle: "@toraena_",
    xUrl: "https://x.com/toraena_",
    icon: "authors/toraena.jpg",
  },
  jony: {
    id: "jony",
    name: "じょにー",
    handle: "@jonyyyyy0101",
    xUrl: "https://x.com/jonyyyyy0101",
    icon: "authors/jony.jpg",
  },
  mk: {
    id: "mk",
    name: "MK",
    handle: "@mai97817898",
    xUrl: "https://x.com/mai97817898",
    icon: "authors/mk.jpg",
  },
  dataneko: {
    id: "dataneko",
    name: "データ猫",
    handle: "@horisi_saitama",
    xUrl: "https://x.com/horisi_saitama",
    icon: "authors/dataneko.jpg",
  },
};

export function diaryAuthorOf(id?: DiaryAuthorId): DiaryAuthor | undefined {
  return id ? diaryAuthors[id] : undefined;
}

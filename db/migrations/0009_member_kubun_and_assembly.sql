-- 0009_member_kubun_and_assembly.sql
-- 会員の区分を3つにする。総会の資料の置き場を作る。
--
-- members.role の値
--   family    家族（正会員）
--   supporter 支援者（正会員）
--   sanjo     賛助会員
--   member    区分がまだ付いていない会員（これまでの「全会員」。事務局が上の3つのどれかに付け直す）

ALTER TABLE members DROP CONSTRAINT IF EXISTS members_role_check;
ALTER TABLE members
    ADD CONSTRAINT members_role_check
    CHECK (role IN ('member', 'family', 'supporter', 'sanjo'));

-- 総会の資料（案内・議案書・議事録）。正会員（family / supporter）だけが見られる
CREATE TABLE assembly_docs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title           TEXT NOT NULL,         -- 例: '令和8年度 通常総会 議案書'
    held_on         DATE NOT NULL,         -- 総会の開催日
    pdf_path        TEXT NOT NULL,         -- assembly-docs バケット内のパス
    visible         BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX assembly_docs_visible_held_idx
    ON assembly_docs (visible, held_on DESC);

-- ほかの表と同じく、policy なしの RLS（サーバ側の service_role だけが読める）
ALTER TABLE assembly_docs ENABLE ROW LEVEL SECURITY;

-- PDF の置き場（非公開のバケット）
INSERT INTO storage.buckets (id, name, public)
VALUES ('assembly-docs', 'assembly-docs', false)
ON CONFLICT (id) DO NOTHING;

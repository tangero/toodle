-- Migration 0012: nedoručené pozvánky a stížnosti na spam (webhook Resendu).
-- E-maily kurzů mají bounce v email_log; pozvánky v email_log nejsou, proto vlastní sloupce.

ALTER TABLE campaign_recipients ADD COLUMN bounced_at TEXT;
ALTER TABLE campaign_recipients ADD COLUMN complained_at TEXT;
CREATE INDEX IF NOT EXISTS idx_campaign_recipients_resend ON campaign_recipients(resend_id);

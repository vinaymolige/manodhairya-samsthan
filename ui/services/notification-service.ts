export async function queueNotification(params: {
  title: string;
  body: string;
  recipientUserId?: string;
}) {
  return {
    ok: true,
    queued: true,
    ...params
  };
}


export type HistoryVideo = {
  id: string;
  videoId: string;
  title: string;
  url: string;
  thumbnail?: string;
  duration?: number;
  driveFileId?: string;
  downloadedAt: string;
};

export type HistoryFolder = {
  folderId: string;
  folderPath: string;
  videos: HistoryVideo[];
  lastDownloadedAt: string;
};

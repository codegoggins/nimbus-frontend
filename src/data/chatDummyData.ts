export type DeliveryStatus = "sent" | "delivered" | "read";
export type MediaType = "image" | "video";
export type SharedFileType = "pdf" | "docx" | "xlsx" | "pptx" | "zip" | "txt";

export interface Member {
  id: string;
  name: string;
  role: "owner" | "admin" | "member";
  avatarUrl: string;
  online: boolean;
  lastSeen: string;
}

export interface MediaItem {
  id: string;
  chatId: string;
  senderId: string;
  type: MediaType;
  fileName: string;
  url: string;
  thumbnailUrl: string;
  caption: string;
  sizeKb: number;
  durationSec?: number;
  width?: number;
  height?: number;
  sentAt: string;
}

export interface SharedFile {
  id: string;
  chatId: string;
  uploadedBy: string;
  fileName: string;
  fileType: SharedFileType;
  sizeKb: number;
  url: string;
  uploadedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  sentAt: string;
  deliveryStatus: DeliveryStatus;
  mediaIds: string[];
  sharedFileIds: string[];
}

export interface ChatSummary {
  id: string;
  type: "direct" | "group";
  title: string;
  avatarUrl: string;
  lastMessage: string;
  unreadCount: number;
  isMuted: boolean;
  isPinned: boolean;
  lastActivity: string;
}

export interface GroupChatData {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  avatarUrl: string;
  participants: Member[];
  messages: Message[];
  media: MediaItem[];
  sharedFiles: SharedFile[];
  tags: string[];
}

export const currentUserId = "u-100";

export const membersDirectory: Member[] = [
  {
    id: "u-100",
    name: "Nilay Singh",
    role: "owner",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    online: true,
    lastSeen: "2026-04-11T10:21:00Z",
  },
  {
    id: "u-101",
    name: "Asha Verma",
    role: "admin",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    online: true,
    lastSeen: "2026-04-11T10:20:00Z",
  },
  {
    id: "u-102",
    name: "Rohit Kulkarni",
    role: "member",
    avatarUrl: "https://i.pravatar.cc/150?img=22",
    online: false,
    lastSeen: "2026-04-11T09:58:00Z",
  },
  {
    id: "u-103",
    name: "Maya Nair",
    role: "member",
    avatarUrl: "https://i.pravatar.cc/150?img=42",
    online: true,
    lastSeen: "2026-04-11T10:19:00Z",
  },
  {
    id: "u-104",
    name: "Ibrahim Khan",
    role: "member",
    avatarUrl: "https://i.pravatar.cc/150?img=14",
    online: false,
    lastSeen: "2026-04-11T09:35:00Z",
  },
  {
    id: "u-105",
    name: "Nina Patel",
    role: "member",
    avatarUrl: "https://i.pravatar.cc/150?img=56",
    online: true,
    lastSeen: "2026-04-11T10:18:00Z",
  },
];

export const chatSummaries: ChatSummary[] = [
  {
    id: "chat-direct-01",
    type: "direct",
    title: "Asha Verma",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    lastMessage: "Shared the launch deck, check slide 14.",
    unreadCount: 3,
    isMuted: false,
    isPinned: true,
    lastActivity: "2026-04-11T10:15:00Z",
  },
  {
    id: "chat-direct-02",
    type: "direct",
    title: "Rohit Kulkarni",
    avatarUrl: "https://i.pravatar.cc/150?img=22",
    lastMessage: "Let us lock release notes by 4 PM.",
    unreadCount: 0,
    isMuted: false,
    isPinned: false,
    lastActivity: "2026-04-11T09:52:00Z",
  },
  {
    id: "group-launch-squad",
    type: "group",
    title: "Launch Squad",
    avatarUrl: "https://ui-avatars.com/api/?name=Launch+Squad",
    lastMessage: "Final QA pass completed, shipping tonight.",
    unreadCount: 8,
    isMuted: false,
    isPinned: true,
    lastActivity: "2026-04-11T10:22:00Z",
  },
  {
    id: "group-creative-studio",
    type: "group",
    title: "Creative Studio",
    avatarUrl: "https://ui-avatars.com/api/?name=Creative+Studio",
    lastMessage: "Uploaded revised banner exports.",
    unreadCount: 2,
    isMuted: false,
    isPinned: false,
    lastActivity: "2026-04-11T10:10:00Z",
  },
];

export const groupChats: GroupChatData[] = [
  {
    id: "group-launch-squad",
    title: "Launch Squad",
    description:
      "Cross-functional team for product launch planning and execution.",
    createdBy: "u-100",
    avatarUrl: "https://ui-avatars.com/api/?name=Launch+Squad",
    tags: ["release", "priority", "product"],
    participants: membersDirectory.slice(0, 5),
    media: [
      {
        id: "m-ls-001",
        chatId: "group-launch-squad",
        senderId: "u-100",
        type: "image",
        fileName: "release_timeline_v3.png",
        url: "https://cdn.example.com/media/release_timeline_v3.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_release_timeline_v3.png",
        caption: "Updated timeline with QA buffer.",
        sizeKb: 1240,
        width: 1920,
        height: 1080,
        sentAt: "2026-04-10T14:10:00Z",
      },
      {
        id: "m-ls-002",
        chatId: "group-launch-squad",
        senderId: "u-100",
        type: "video",
        fileName: "deployment_walkthrough.mp4",
        url: "https://cdn.example.com/media/deployment_walkthrough.mp4",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_deployment_walkthrough.jpg",
        caption: "Deployment runbook recording.",
        sizeKb: 18640,
        durationSec: 286,
        sentAt: "2026-04-10T16:30:00Z",
      },
      {
        id: "m-ls-003",
        chatId: "group-launch-squad",
        senderId: "u-101",
        type: "image",
        fileName: "user_growth_projection.png",
        url: "https://cdn.example.com/media/user_growth_projection.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_user_growth_projection.png",
        caption: "Revised growth forecast.",
        sizeKb: 980,
        width: 1366,
        height: 768,
        sentAt: "2026-04-10T18:12:00Z",
      },
      {
        id: "m-ls-004",
        chatId: "group-launch-squad",
        senderId: "u-101",
        type: "video",
        fileName: "campaign_cut_v2.mp4",
        url: "https://cdn.example.com/media/campaign_cut_v2.mp4",
        thumbnailUrl: "https://cdn.example.com/media/thumb_campaign_cut_v2.jpg",
        caption: "Short campaign draft.",
        sizeKb: 22310,
        durationSec: 41,
        sentAt: "2026-04-10T19:03:00Z",
      },
      {
        id: "m-ls-005",
        chatId: "group-launch-squad",
        senderId: "u-102",
        type: "image",
        fileName: "api_error_rate_heatmap.png",
        url: "https://cdn.example.com/media/api_error_rate_heatmap.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_api_error_rate_heatmap.png",
        caption: "Latest production heatmap.",
        sizeKb: 1112,
        width: 1920,
        height: 1080,
        sentAt: "2026-04-10T20:05:00Z",
      },
      {
        id: "m-ls-006",
        chatId: "group-launch-squad",
        senderId: "u-102",
        type: "video",
        fileName: "incident_replay_11apr.mp4",
        url: "https://cdn.example.com/media/incident_replay_11apr.mp4",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_incident_replay_11apr.jpg",
        caption: "Replay of the timeout issue.",
        sizeKb: 30110,
        durationSec: 512,
        sentAt: "2026-04-10T21:40:00Z",
      },
      {
        id: "m-ls-007",
        chatId: "group-launch-squad",
        senderId: "u-103",
        type: "image",
        fileName: "hero_banner_options.png",
        url: "https://cdn.example.com/media/hero_banner_options.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_hero_banner_options.png",
        caption: "Option A and B for homepage hero.",
        sizeKb: 890,
        width: 1600,
        height: 900,
        sentAt: "2026-04-11T07:55:00Z",
      },
      {
        id: "m-ls-008",
        chatId: "group-launch-squad",
        senderId: "u-103",
        type: "video",
        fileName: "motion_preview_intro.mp4",
        url: "https://cdn.example.com/media/motion_preview_intro.mp4",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_motion_preview_intro.jpg",
        caption: "Motion intro preview.",
        sizeKb: 9550,
        durationSec: 34,
        sentAt: "2026-04-11T08:18:00Z",
      },
      {
        id: "m-ls-009",
        chatId: "group-launch-squad",
        senderId: "u-104",
        type: "image",
        fileName: "qa_matrix_snapshot.png",
        url: "https://cdn.example.com/media/qa_matrix_snapshot.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_qa_matrix_snapshot.png",
        caption: "Current QA matrix snapshot.",
        sizeKb: 1330,
        width: 2048,
        height: 1152,
        sentAt: "2026-04-11T08:42:00Z",
      },
      {
        id: "m-ls-010",
        chatId: "group-launch-squad",
        senderId: "u-104",
        type: "video",
        fileName: "regression_suite_summary.mp4",
        url: "https://cdn.example.com/media/regression_suite_summary.mp4",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_regression_suite_summary.jpg",
        caption: "Regression suite summary clip.",
        sizeKb: 12110,
        durationSec: 66,
        sentAt: "2026-04-11T09:04:00Z",
      },
    ],
    sharedFiles: [
      {
        id: "f-ls-001",
        chatId: "group-launch-squad",
        uploadedBy: "u-100",
        fileName: "launch_checklist_v5.pdf",
        fileType: "pdf",
        sizeKb: 834,
        url: "https://cdn.example.com/files/launch_checklist_v5.pdf",
        uploadedAt: "2026-04-10T13:42:00Z",
      },
      {
        id: "f-ls-002",
        chatId: "group-launch-squad",
        uploadedBy: "u-101",
        fileName: "marketing_copy_final.docx",
        fileType: "docx",
        sizeKb: 248,
        url: "https://cdn.example.com/files/marketing_copy_final.docx",
        uploadedAt: "2026-04-10T18:20:00Z",
      },
      {
        id: "f-ls-003",
        chatId: "group-launch-squad",
        uploadedBy: "u-102",
        fileName: "error_budget_april.xlsx",
        fileType: "xlsx",
        sizeKb: 522,
        url: "https://cdn.example.com/files/error_budget_april.xlsx",
        uploadedAt: "2026-04-10T20:16:00Z",
      },
      {
        id: "f-ls-004",
        chatId: "group-launch-squad",
        uploadedBy: "u-103",
        fileName: "creative_assets_overview.pptx",
        fileType: "pptx",
        sizeKb: 2140,
        url: "https://cdn.example.com/files/creative_assets_overview.pptx",
        uploadedAt: "2026-04-11T07:58:00Z",
      },
      {
        id: "f-ls-005",
        chatId: "group-launch-squad",
        uploadedBy: "u-104",
        fileName: "qa_run_logs.zip",
        fileType: "zip",
        sizeKb: 4120,
        url: "https://cdn.example.com/files/qa_run_logs.zip",
        uploadedAt: "2026-04-11T09:08:00Z",
      },
      {
        id: "f-ls-006",
        chatId: "group-launch-squad",
        uploadedBy: "u-104",
        fileName: "post_launch_notes.txt",
        fileType: "txt",
        sizeKb: 18,
        url: "https://cdn.example.com/files/post_launch_notes.txt",
        uploadedAt: "2026-04-11T09:35:00Z",
      },
    ],
    messages: [
      {
        id: "msg-ls-001",
        chatId: "group-launch-squad",
        senderId: "u-100",
        text: "Morning team. QA, marketing, and release tracks are all green?",
        sentAt: "2026-04-11T08:00:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-001"],
        sharedFileIds: ["f-ls-001"],
      },
      {
        id: "msg-ls-002",
        chatId: "group-launch-squad",
        senderId: "u-100",
        text: "I uploaded deployment walkthrough. Please review before 11.",
        sentAt: "2026-04-11T08:10:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-002"],
        sharedFileIds: [],
      },
      {
        id: "msg-ls-003",
        chatId: "group-launch-squad",
        senderId: "u-101",
        text: "Campaign creatives are finalized. Sharing projections and cut.",
        sentAt: "2026-04-11T08:15:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-003", "m-ls-004"],
        sharedFileIds: ["f-ls-002"],
      },
      {
        id: "msg-ls-004",
        chatId: "group-launch-squad",
        senderId: "u-101",
        text: "Need final CTA copy approval in the next 20 mins.",
        sentAt: "2026-04-11T08:31:00Z",
        deliveryStatus: "read",
        mediaIds: [],
        sharedFileIds: [],
      },
      {
        id: "msg-ls-005",
        chatId: "group-launch-squad",
        senderId: "u-102",
        text: "Timeout spike from one region. Attached replay and heatmap.",
        sentAt: "2026-04-11T08:44:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-005", "m-ls-006"],
        sharedFileIds: ["f-ls-003"],
      },
      {
        id: "msg-ls-006",
        chatId: "group-launch-squad",
        senderId: "u-102",
        text: "Mitigation deployed, watching metrics for 30 mins.",
        sentAt: "2026-04-11T09:02:00Z",
        deliveryStatus: "read",
        mediaIds: [],
        sharedFileIds: [],
      },
      {
        id: "msg-ls-007",
        chatId: "group-launch-squad",
        senderId: "u-103",
        text: "Uploaded hero options and motion preview for approval.",
        sentAt: "2026-04-11T09:06:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-007", "m-ls-008"],
        sharedFileIds: ["f-ls-004"],
      },
      {
        id: "msg-ls-008",
        chatId: "group-launch-squad",
        senderId: "u-103",
        text: "If approved, final exports in 10 mins.",
        sentAt: "2026-04-11T09:09:00Z",
        deliveryStatus: "read",
        mediaIds: [],
        sharedFileIds: [],
      },
      {
        id: "msg-ls-009",
        chatId: "group-launch-squad",
        senderId: "u-104",
        text: "Regression run complete. Sharing matrix and summary clip.",
        sentAt: "2026-04-11T09:12:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-ls-009", "m-ls-010"],
        sharedFileIds: ["f-ls-005", "f-ls-006"],
      },
      {
        id: "msg-ls-010",
        chatId: "group-launch-squad",
        senderId: "u-104",
        text: "No blocker left. Good to proceed for evening release.",
        sentAt: "2026-04-11T09:27:00Z",
        deliveryStatus: "read",
        mediaIds: [],
        sharedFileIds: [],
      },
    ],
  },
  {
    id: "group-creative-studio",
    title: "Creative Studio",
    description: "Design and content collaboration for campaign assets.",
    createdBy: "u-101",
    avatarUrl: "https://ui-avatars.com/api/?name=Creative+Studio",
    tags: ["design", "media", "content"],
    participants: [
      membersDirectory[0],
      membersDirectory[1],
      membersDirectory[3],
      membersDirectory[5],
    ],
    media: [
      {
        id: "m-cs-001",
        chatId: "group-creative-studio",
        senderId: "u-101",
        type: "image",
        fileName: "brand_grid_option_c.png",
        url: "https://cdn.example.com/media/brand_grid_option_c.png",
        thumbnailUrl:
          "https://cdn.example.com/media/thumb_brand_grid_option_c.png",
        caption: "Option C layout grid.",
        sizeKb: 740,
        width: 1440,
        height: 900,
        sentAt: "2026-04-11T09:40:00Z",
      },
      {
        id: "m-cs-002",
        chatId: "group-creative-studio",
        senderId: "u-105",
        type: "video",
        fileName: "ad_cut_15s_v4.mp4",
        url: "https://cdn.example.com/media/ad_cut_15s_v4.mp4",
        thumbnailUrl: "https://cdn.example.com/media/thumb_ad_cut_15s_v4.jpg",
        caption: "15 sec cut with updated ending.",
        sizeKb: 16330,
        durationSec: 15,
        sentAt: "2026-04-11T09:52:00Z",
      },
    ],
    sharedFiles: [
      {
        id: "f-cs-001",
        chatId: "group-creative-studio",
        uploadedBy: "u-101",
        fileName: "creative_brief_v7.pdf",
        fileType: "pdf",
        sizeKb: 403,
        url: "https://cdn.example.com/files/creative_brief_v7.pdf",
        uploadedAt: "2026-04-11T09:20:00Z",
      },
      {
        id: "f-cs-002",
        chatId: "group-creative-studio",
        uploadedBy: "u-105",
        fileName: "final_export_checklist.xlsx",
        fileType: "xlsx",
        sizeKb: 129,
        url: "https://cdn.example.com/files/final_export_checklist.xlsx",
        uploadedAt: "2026-04-11T09:58:00Z",
      },
    ],
    messages: [
      {
        id: "msg-cs-001",
        chatId: "group-creative-studio",
        senderId: "u-101",
        text: "Sharing latest creative brief and grid option C.",
        sentAt: "2026-04-11T09:41:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-cs-001"],
        sharedFileIds: ["f-cs-001"],
      },
      {
        id: "msg-cs-002",
        chatId: "group-creative-studio",
        senderId: "u-105",
        text: "Uploaded 15s cut plus export checklist.",
        sentAt: "2026-04-11T09:59:00Z",
        deliveryStatus: "read",
        mediaIds: ["m-cs-002"],
        sharedFileIds: ["f-cs-002"],
      },
    ],
  },
];

export const allMediaItems: MediaItem[] = groupChats.flatMap(
  (group) => group.media,
);
export const allSharedFiles: SharedFile[] = groupChats.flatMap(
  (group) => group.sharedFiles,
);
export const allMessages: Message[] = groupChats.flatMap(
  (group) => group.messages,
);

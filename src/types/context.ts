import { Context, Conversation, ConversationFlavor } from "grammy";
import { UserProfile } from "../utils/calories.js";

export type MyContext = Context & ConversationFlavor;
export type MyConversation = Conversation<MyContext>;

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DemoRequest {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    addDemoRequest(name: string, email: string, company: string, message: string): Promise<void>;
    getAllDemoRequests(): Promise<Array<DemoRequest>>;
    getAllNewsletterSubscribers(): Promise<Array<string>>;
    subscribeNewsletter(email: string): Promise<void>;
}

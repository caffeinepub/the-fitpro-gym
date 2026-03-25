import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FreeTrial {
    age?: bigint;
    preferredDay: string;
    name: string;
    healthCondition?: string;
    preferredTime: string;
    timestamp: Time;
    phone: string;
    program: string;
}
export type Time = bigint;
export interface FreeTrialInput {
    age?: bigint;
    preferredDay: string;
    name: string;
    healthCondition?: string;
    preferredTime: string;
    phone: string;
    program: string;
}
export interface backendInterface {
    createFreeTrial(input: FreeTrialInput): Promise<void>;
    deleteFreeTrial(name: string): Promise<void>;
    getAllFreeTrials(): Promise<Array<FreeTrial>>;
    getFreeTrial(name: string): Promise<FreeTrial>;
    updateFreeTrial(input: FreeTrialInput): Promise<void>;
}

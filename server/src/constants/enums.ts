export enum UserVerifyStatus {
  Unverified, // chưa xác thực email, mặc định = 0
  Verified, // đã xác thực email
  Banned // bị khóa
}

export enum BloodStatus {
  EMPTY = 'EMPTY',
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

export const BloodGroupEnum = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const

export enum AppointmentStatus {
  Pending,
  Confirmed,
  OnGoing,
  Completed,
  Cancelled
}

export enum BloodRequestStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
  Completed = 'Completed'
}

export enum AlertStatus {
  Pending = 'PENDING',
  Completed = 'COMPLETED',
  Canceled = 'CANCELED',
  Resolved = 'RESOLVED'
}

export enum DonationResgistrationStatus {
  Pending = 'PENDING',
  Approved = 'APPROVED',
  Rejected = 'REJECTED'
}

export enum TokenTypes {
  AccessToken,
  RefreshToken,
  EmailVerificationToken,
  ForgotPasswordToken
}
export enum UserRole {
  User, //0
  Admin, //1
  Staff, //2
  Headstaff //3
}
export enum MediaType {
  Image, //0
  Video //1
}

export enum DonationStatus {
  Pending = 'PENDING',
  Approved = 'APPROVED',
  Ready = 'READY',
  Ended = 'ENDED',
  Delivered = 'DELIVERED',
  Canceled = 'CANCELED'
}

export enum StaffStatus {
  Unavailable = 'UNAVAILABLE',
  Ready = 'READY',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export enum MemberStatus {
  Done = 'DONE',
  Pending = 'PENDING',
  Canceled = 'CANCELED',
  Approved = 'APPROVED',
  Rejected = 'REJECTED'
}

enum UserRoleRedirectPath {
  Admin = '/dashboard/admin',
  Staff = '/dashboard/staff',
  User = '/home'
}

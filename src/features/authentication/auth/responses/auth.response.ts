export class AuthResponse {
  message: string;

  accessToken?: string;

  user: {
    id: number;
    fullName: string;
    email: string;
    phoneNumber: string;
  };
}

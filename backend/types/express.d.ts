declare global {
  namespace Express {
    interface Request {
      user?: any
      userHasClaim(claim: string): boolean
      isAdmin(): boolean
      token?: string
    }
    interface Response {
      error(statusCode: number, message?: string, details?: any): void
    }
  }
}

export {};

import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { LRUCache } from 'lru-cache';
import { CryptoService } from '../../../core/services/crypto.service';

export interface OtpRecord {
  otpHash: string;
  userId: string;
  attempts: number;
  lastRequestedAt: number;
}

@Injectable()
export class OtpCacheService {
  private cache: LRUCache<string, OtpRecord>;
  private readonly MAX_ATTEMPTS = 3;
  private readonly RATE_LIMIT_MS = 60 * 1000; // 1 minute between requests

  constructor(private readonly crypto: CryptoService) {
    this.cache = new LRUCache<string, OtpRecord>({
      max: 10000, // Handle up to 10k concurrent OTPs
      ttl: 5 * 60 * 1000, // 5 minutes standard TTL
    });
  }

  /**
   * Sets a new OTP for the given email.
   * Includes rate limiting to prevent spamming.
   */
  setOtp(email: string, otp: string, userId: string): void {
    const existing = this.cache.get(email);
    
    if (existing && Date.now() - existing.lastRequestedAt < this.RATE_LIMIT_MS) {
      const waitTime = Math.ceil((this.RATE_LIMIT_MS - (Date.now() - existing.lastRequestedAt)) / 1000);
      throw new BadRequestException(`Please wait ${waitTime} seconds before requesting another OTP`);
    }

    const otpHash = this.crypto.hashToken(otp);
    this.cache.set(email, {
      otpHash,
      userId,
      attempts: 0,
      lastRequestedAt: Date.now(),
    });
  }

  /**
   * Verifies the OTP for the given email.
   * Tracks failed attempts and revokes OTP after too many failures.
   */
  verifyOtp(email: string, otp: string): string {
    const record = this.cache.get(email);
    
    if (!record) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    const otpHash = this.crypto.hashToken(otp);
    
    if (record.otpHash !== otpHash) {
      record.attempts++;
      
      if (record.attempts >= this.MAX_ATTEMPTS) {
        this.cache.delete(email);
        throw new UnauthorizedException('Too many failed attempts. Please request a new OTP.');
      }
      
      this.cache.set(email, record); // Update attempts in cache
      throw new UnauthorizedException(`Invalid OTP. ${this.MAX_ATTEMPTS - record.attempts} attempts remaining.`);
    }

    const userId = record.userId;
    this.cache.delete(email); // OTP used successfully
    return userId;
  }
}

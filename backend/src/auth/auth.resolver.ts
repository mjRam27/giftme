import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';

@Resolver()
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation('signup')
  async signup(
    @Args('input') input: { name: string; email: string; password: string },
  ) {
    return this.authService.signup(input.name, input.email, input.password);
  }

  @Mutation('login')
  async login(@Args('input') input: { email: string; password: string }) {
    return this.authService.login(input.email, input.password);
  }

  @Mutation('refreshToken')
  async refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
}

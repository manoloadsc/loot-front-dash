export function getInitialsFromTwoNames(firstname: string, lastName: string): string {
    const firstInitial = firstname.trim()[0];
    const secondInitial = lastName.trim()[0];
    return firstInitial + secondInitial;
  }
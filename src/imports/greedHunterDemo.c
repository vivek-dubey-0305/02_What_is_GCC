#include <stdio.h>

void admin_panel() {
    printf("\n[+] Admin Access Granted\n");
    printf("[+] Internal GreedHunterAcademy Panel Opened\n\n");
}

void student_login() {
    char username[20];

    printf("Enter Username: ");
    scanf("%s", username);

    printf("\nWelcome %s\n", username);
}

int main() {

    printf("=====================================\n");
    printf("     GreedHunterAcademy Labs\n");
    printf("      Inside The Stack Demo\n");
    printf("=====================================\n\n");

    student_login();

    printf("\nSession Ended Normally\n");

    return 0;
}

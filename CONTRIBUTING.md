# Contributing to Arunika

First off, thank you for considering contributing to Arunika! It's people like you that make open source such a great community.

## Where do I go from here?

If you've noticed a bug or have a feature request, [make one](https://github.com/your-username/arunika-project/issues/new)! It's generally best if you get confirmation of your bug or approval for your feature request this way before starting to code.

### Fork & create a branch

If this is something you think you can fix, then fork the repository and create a branch with a descriptive name.

A good branch name would be (where issue #325 is the ticket you're working on):

```sh
git checkout -b 325-add-new-payment-gateway
```

### Get the project running

Make sure you have the prerequisites installed as mentioned in the `README.md` file.

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/arunika-project.git
    cd arunika-project
    ```
2.  Install dependencies:
    ```sh
    npm install
    ```
3.  Set up your `.env.local` file by copying `.env.example` (if it exists) and filling in the required API keys.
4.  Run the development server:
    ```sh
    npm run dev
    ```

### Make your changes

Make your changes to the codebase. Ensure that your code follows the existing style of the project.

### Commit your changes

Commit your changes with a clear and descriptive commit message.

```sh
git commit -m "feat: Add new payment gateway for checkout"
```

### Push to your fork and submit a pull request

Push your branch to your fork and open a pull request to the `main` branch of the upstream repository. Please provide a clear title and description for your pull request, linking to the issue if applicable.

Thank you for your contribution!

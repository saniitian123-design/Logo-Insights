import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ShopPage from "@/pages/shop";
import { StoreCartProvider } from "@/store/cart-context";
import LuxuryCursor from "@/components/ui/luxury-cursor";
import ParticleBackground from "@/components/ui/particle-background";
import LoadingScreen from "@/components/ui/loading-screen";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/shop">{() => <ShopPage mode="shop" />}</Route>
      <Route path="/cart">{() => <ShopPage mode="cart" />}</Route>
      <Route path="/checkout">{() => <ShopPage mode="checkout" />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StoreCartProvider>
        <TooltipProvider>
          <LoadingScreen />
          <LuxuryCursor />
          <ParticleBackground />
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </StoreCartProvider>
    </QueryClientProvider>
  );
}

export default App;
